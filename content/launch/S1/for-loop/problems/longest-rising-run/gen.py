# Args: seed n lo hi mode. Prints n, then n visitor counts in lo..hi.
# mode 0: random. mode 1: strictly rising (needs hi - lo + 1 >= n). mode 2: all equal.
# mode 3: long rising stretches with a few drops.
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi, mode = (int(x) for x in args[:5])
rng = random.Random(seed)
if mode == 1:
    vals = sorted(rng.sample(range(lo, hi + 1), n))
elif mode == 2:
    v = rng.randint(lo, hi)
    vals = [v] * n
elif mode == 3:
    vals = []
    cur = rng.randint(lo, (lo + hi) // 2)
    for _ in range(n):
        if rng.random() < 0.02 or cur >= hi:
            cur = rng.randint(lo, (lo + hi) // 2)
        else:
            cur = min(hi, cur + rng.randint(0, 3))
        vals.append(cur)
else:
    vals = [rng.randint(lo, hi) for _ in range(n)]
print(n)
print(" ".join(map(str, vals)))
