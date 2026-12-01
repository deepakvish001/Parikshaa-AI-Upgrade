# Args: seed n lo hi [mode]. Prints one test.
# Modes: random (default), zerosum (pairs x and -x shuffled: the whole lane adds up to 0),
#        zeros (about 70% zeros, so many splits tie), big (values close to hi),
#        mirror (the second half mirrors the first, so the middle split is perfect),
#        early (the best split is near the start and is followed by ties of zeros).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
if mode == "zerosum":
    m = max(1, min(abs(lo), abs(hi)))
    vals = []
    while len(vals) + 2 <= n:
        x = rng.randint(1, m)
        vals += [x, -x]
    while len(vals) < n:
        vals.append(0)
    rng.shuffle(vals)
elif mode == "zeros":
    vals = [0 if rng.random() < 0.7 else rng.randint(lo, hi) for _ in range(n)]
elif mode == "big":
    vals = [rng.randint(max(lo, hi - 1000), hi) for _ in range(n)]
elif mode == "mirror":
    half = [rng.randint(lo, hi) for _ in range(n // 2)]
    vals = half + ([0] if n % 2 else []) + half[::-1]
elif mode == "early":
    x = rng.randint(max(1, lo), hi)
    vals = [x] + [0] * (n - 2) + [x]
else:
    vals = [rng.randint(lo, hi) for _ in range(n)]
print(n)
print(" ".join(map(str, vals)))
