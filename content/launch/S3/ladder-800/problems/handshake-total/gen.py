# Args: seed t mode. Prints one input: t, then t lines "n m".
# Modes:
#   small  - up to 6 tests, n <= 9 (the brute checks these)
#   edge32 - n around 46341, where n * (n - 1) stops fitting in 32 bits
#   double - n close to 10^9 with odd low bits: n * (n - 1) / 2 in a double loses the last digits
#   max    - n = 10^9 in every test, m anywhere from 0 to n
#   random - n of every size from 1 to 10^9, m anywhere from 0 to n
import random
import sys

args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
N = 10**9


def pick_m(n):
    r = rng.random()
    if r < 0.15:
        return 0
    if r < 0.25:
        return n
    if r < 0.35:
        return rng.randint(0, min(n, 3))
    return rng.randint(0, n)


rows = []
if mode == "small":
    for _ in range(rng.randint(1, 6)):
        n = rng.randint(1, 9)
        rows.append((n, rng.randint(0, n)))
else:
    for _ in range(t):
        if mode == "edge32":
            n = rng.randint(46000, 70000)
        elif mode == "double":
            n = N - rng.randint(0, 10**6)
        elif mode == "max":
            n = N
        else:
            n = int(10 ** rng.uniform(0, 9))
            n = max(1, min(N, n))
        rows.append((n, pick_m(n)))
print(len(rows))
print("\n".join(f"{n} {m}" for n, m in rows))
