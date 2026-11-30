# Args: seed n mode. Prints one test: n, then n distinct values in 1..10^9 on 1 line.
# Modes:
#   random - distinct values anywhere
#   small  - a shuffle of n distinct values from 1..2n (the brute checks these)
#   rise   - rising values (each new value is above all earlier ones; O(k) counting is slowest)
#   fall   - falling values (every answer is 0)
#   zigzag - small and large values in turn, closing in on the middle
#   near   - values close to 10^9
#   almost - rising values with a few random swaps
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
M = 10**9
if mode == "small":
    vals = rng.sample(range(1, 2 * n + 1), n)
elif mode in ("rise", "fall", "almost"):
    vals = sorted(rng.sample(range(1, M + 1), n))
    if mode == "fall":
        vals.reverse()
    if mode == "almost":
        for _ in range(max(1, n // 50)):
            a, b = rng.randrange(n), rng.randrange(n)
            vals[a], vals[b] = vals[b], vals[a]
elif mode == "zigzag":
    srt = sorted(rng.sample(range(1, M + 1), n))
    vals = []
    lo, hi = 0, n - 1
    while lo <= hi:
        vals.append(srt[lo])
        lo += 1
        if lo <= hi:
            vals.append(srt[hi])
            hi -= 1
elif mode == "near":
    vals = rng.sample(range(M - 3 * n, M + 1), n)
else:
    vals = rng.sample(range(1, M + 1), n)
print(n)
print(" ".join(map(str, vals)))
