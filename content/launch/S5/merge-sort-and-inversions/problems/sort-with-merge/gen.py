# Args: seed n lo hi [mode]. Prints one test: n numbers in lo..hi.
# Modes: random (default), sorted (no jumps at all), reversed (strictly decreasing where the range allows),
#        dup (only 4 different values: many ties, which are never jumps),
#        halves (each half of every merge is sorted on its own: the classic "two sorted runs" shape),
#        zigzag (big, small, big, small: a jump in almost every merge).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)

if mode == "dup":
    pool = [rng.randint(lo, hi) for _ in range(4)]
    a = [rng.choice(pool) for _ in range(n)]
elif mode in ("sorted", "reversed"):
    a = sorted(rng.randint(lo, hi) for _ in range(n))
    if mode == "reversed":
        a.reverse()
elif mode == "halves":
    h = (n + 1) // 2
    a = sorted(rng.randint(lo, hi) for _ in range(h)) + sorted(rng.randint(lo, hi) for _ in range(n - h))
elif mode == "zigzag":
    mid = lo + (hi - lo) // 2
    a = [rng.randint(mid + 1, hi) if k % 2 == 0 else rng.randint(lo, mid) for k in range(n)]
else:
    a = [rng.randint(lo, hi) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
