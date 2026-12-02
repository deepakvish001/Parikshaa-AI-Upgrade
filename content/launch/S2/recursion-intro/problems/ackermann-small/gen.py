# Args: seed t mlo mhi amax [mode]. Prints one test: t pairs m n with mlo <= m <= mhi.
# Every pair has A(m, n) <= amax (amax <= 1000), and all answers together add up to at most 1500.
# Modes: random (default: n uniform in the allowed range), big (n as large as allowed),
#        zero (about a third of the n are 0).
# The call-stack depth of every pair is computed below and checked to stay at most 1004.
import random
import sys

args = sys.stdin.readline().split()
seed, t, mlo, mhi, amax = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)
assert amax <= 1000


def value(m, n):
    # Closed forms for m <= 3 (they match the recursion; see the editorial).
    return [n + 1, n + 2, 2 * n + 3, 2 ** (n + 3) - 3][m]


# depth[m][n]: frames on the stack at the deepest point of A(m, n), from the same three rules:
# D(0, n) = 1; D(m, 0) = 1 + D(m - 1, 1); D(m, n) = 1 + max(D(m, n - 1), D(m - 1, A(m, n - 1))).
LIM = 1002
depth = [[1] * (LIM + 1)]
for m in range(1, 4):
    row = []
    for n in range(LIM + 1):
        if value(m, n) > 1000:
            break
        if n == 0:
            row.append(1 + depth[m - 1][1])
        else:
            row.append(1 + max(row[n - 1], depth[m - 1][value(m, n - 1)]))
    depth.append(row)


def max_n(m, cap):
    n = 0
    while value(m, n + 1) <= cap:
        n += 1
    return n


budget = 1500
pairs = []
for k in range(t):
    left = t - k - 1  # pairs still to come after this one; keep 1 for each (A(0, 0) = 1; m may go down to fit)
    cap = min(amax, budget - left)
    m = rng.randint(mlo, mhi)
    while value(m, 0) > cap:
        m -= 1
    top = max_n(m, cap)
    if mode == "big":
        n = top
    elif mode == "zero" and rng.random() < 0.34:
        n = 0
    else:
        n = rng.randint(0, top)
    assert depth[m][n] <= 1004
    budget -= value(m, n)
    pairs.append(f"{m} {n}")
print("\n".join([str(t)] + pairs))
