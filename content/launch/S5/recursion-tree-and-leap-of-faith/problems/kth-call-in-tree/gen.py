# Args: seed t lo hi [mode]. Prints one test: t queries "n k" with n in lo..hi and 1 <= k <= size(n).
# size(m) = number of calls walk(m) makes: size(0) = size(1) = 1, size(m) = 1 + size(m - 1) + size(m - 2).
# Modes:
#   random  (default) k uniform in 1..size(n): most answers are 0 or 1, because most calls are leaves.
#   inner   pick a call by walking down from the root and stopping at a random depth: answers of every size.
#   bound   a random call, then k is its first or last number, or the first or last number of one of
#           its children: the places where "go left" and "go right" meet (k - 1 == size(n - 1) and friends).
#   deep    walk many levels down (mostly into the second child) and take the first or last number of that
#           subtree, or one next to it: a k that is only one off matters, though k is about 10^17.
#   ends    k is 1 (the root) or size(n) (the very last call), or the two calls around the root's split.
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
assert 1 <= t <= 10000 and 0 <= lo <= hi <= 85

size = [1, 1]
for m in range(2, 86):
    size.append(1 + size[m - 1] + size[m - 2])
assert size[85] < 2**63


def random_call(n):
    """(m, k): a call walk(m) somewhere in walk(n) and its number k, found by walking down."""
    m, k = n, 1
    stop = rng.random()
    while m >= 2 and rng.random() > stop * 0.3:
        if rng.random() < 0.5:
            m, k = m - 1, k + 1
        else:
            k += 1 + size[m - 1]
            m -= 2
    return m, k


lines = [str(t)]
for _ in range(t):
    n = rng.randint(lo, hi)
    if mode == "random":
        k = rng.randint(1, size[n])
    elif mode == "inner":
        k = random_call(n)[1]
    elif mode == "bound":
        m, start = random_call(n)
        last = start + size[m] - 1
        picks = [start, last]
        if m >= 2:
            picks += [start + size[m - 1], start + 1 + size[m - 1], start + 2 + size[m - 1]]
        k = rng.choice([p for p in picks if 1 <= p <= size[n]])
    elif mode == "deep":
        m, start = n, 1
        low = rng.randint(2, 12)
        while m > low:
            if rng.random() < 0.3:
                m, start = m - 1, start + 1
            else:
                start += 1 + size[m - 1]
                m -= 2
        last = start + size[m] - 1
        k = rng.choice([start, last, start + size[m - 1], start + 1 + size[m - 1]])
        k = min(max(k, 1), size[n])
    elif mode == "ends":
        picks = [1, size[n]]
        if n >= 2:
            picks += [1 + size[n - 1], 2 + size[n - 1]]
        k = rng.choice(picks)
    else:
        raise SystemExit("unknown mode " + mode)
    assert 1 <= k <= size[n]
    lines.append(f"{n} {k}")
print("\n".join(lines))
