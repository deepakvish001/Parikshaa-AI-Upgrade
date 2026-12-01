# Args: seed t n mode. Prints one input: t tests "n s". n is the largest n of a test;
# the caller keeps the sum of n <= 10^5 (each test uses at most n).
# Modes:
#   small  - n in 1..n, s in 1..45
#   edge   - n in 1..n, s = need - 1, need or need + 1 (need = n(n+1)/2)
#   gap    - n in 2..n, s in n..need-1: s >= n, yet no answer
#   big    - n in 1..n, s up to 10^18
#   exact  - n fixed, s = need + a small extra
#   tight  - n fixed, s = need - 1 (no answer) or need (only 1 2 ... n)
#   mixed  - every mode above
import random
import sys

args = sys.stdin.readline().split()
seed, t, n = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "small"
rng = random.Random(seed)
S = 10**18


def one(m):
    if m == "small":
        return rng.randint(1, n), rng.randint(1, 45)
    if m == "edge":
        k = rng.randint(1, n)
        need = k * (k + 1) // 2
        return k, max(1, need + rng.randint(-1, 1))
    if m == "gap":
        k = rng.randint(2, max(2, n))
        need = k * (k + 1) // 2
        return k, rng.randint(k, need - 1)
    if m == "big":
        k = rng.randint(1, n)
        return k, rng.randint(max(1, S - 10**15), S) if rng.random() < 0.5 else rng.randint(1, S)
    if m == "exact":
        need = n * (n + 1) // 2
        return n, need + rng.randint(0, 10**6)
    if m == "tight":
        need = n * (n + 1) // 2
        return n, need - rng.randint(0, 1)
    return one(rng.choice(["small", "edge", "gap", "big"]))


lines = [str(t)]
for _ in range(t):
    k, s = one(mode)
    lines.append(f"{k} {s}")
print("\n".join(lines))
