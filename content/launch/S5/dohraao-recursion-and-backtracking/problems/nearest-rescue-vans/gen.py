# Args: seed n k lo hi [mode]. Prints one test: n van positions and the breakdown point x, all in lo..hi.
# k: a number 1..n, or 0 for a random k, or -1 for k = n, or -2 for k = n / 2.
# Modes: random (default), ties (positions mirror each other around x, so many distances repeat),
#        sorted (x = lo and positions lo+1, lo+2, ... in increasing order: the keys arrive sorted),
#        far (x = lo and positions near hi: distances close to hi - lo, past 2^31 when the range is wide),
#        same (every van at one position: all distances equal, only van numbers decide),
#        falling (x = lo and positions in decreasing order: the keys arrive sorted from large to small).
import random
import sys

args = sys.stdin.readline().split()
seed, n, k, lo, hi = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)

if mode == "sorted":
    x = lo
    p = [lo + 1 + i for i in range(n)]
elif mode == "falling":
    x = lo
    p = [lo + n - i for i in range(n)]
elif mode == "far":
    x = lo
    p = [rng.randint(max(lo, hi - 1000), hi) for _ in range(n)]
elif mode == "ties":
    x = rng.randint(lo + (hi - lo) // 4, hi - (hi - lo) // 4)
    span = max(1, min(x - lo, hi - x, 50))
    p = [x + rng.choice((-1, 1)) * rng.randint(0, span) for _ in range(n)]
elif mode == "same":
    x = rng.randint(lo, hi)
    p = [rng.randint(lo, hi)] * n
else:
    x = rng.randint(lo, hi)
    p = [rng.randint(lo, hi) for _ in range(n)]

if k == 0:
    k = rng.randint(1, n)
elif k == -1:
    k = n
elif k == -2:
    k = max(1, n // 2)
print(n, k, x)
print(" ".join(map(str, p)))
