# Args: seed n lo hi [mode]. Prints one test: n, then n values in lo..hi.
# Modes: random (default),
#        pairs (values come as m + d and m - d around a middle m, plus some m itself,
#               so the average is exactly m and several values equal it),
#        same (every value equal: nothing is above the average).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
if mode == "pairs":
    m = rng.randint(lo, hi)
    span = min(m - lo, hi - m)
    a = []
    while len(a) < n:
        if len(a) + 2 <= n and rng.random() < 0.6:
            d = rng.randint(0, span)
            a += [m + d, m - d]
        else:
            a.append(m)
    rng.shuffle(a)
elif mode == "same":
    a = [rng.randint(lo, hi)] * n
else:
    a = [rng.randint(lo, hi) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
