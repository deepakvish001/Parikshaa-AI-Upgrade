# Args: seed n maxh Emode k mode. Prints one test: "n E k" and n heights in 0..maxh.
# Emode: a number (E itself), or "half" (about half of what the whole road needs), or "big" (10^12),
# or "tie" (exactly the energy needed to reach the middle point: a "<" instead of "<=" stops early).
# k is cut to n; k = -1 means one tow fewer than the number of climbs.
# Modes:
#   random   any heights
#   up       a road that mostly climbs (many climbs)
#   saw      up and down teeth of random sizes
#   flat     long flat and downhill stretches with a few climbs
#   bigfirst the biggest climbs come first (towing the first climbs looks good but is not)
#   bigend   small climbs first, one huge climb near the end
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxh = int(args[0]), int(args[1]), int(args[2])
emode, k = args[3], int(args[4])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)
h = []
cur = rng.randint(0, maxh // 4)
for i in range(n):
    if mode == "up":
        cur = min(maxh, max(0, cur + rng.randint(-maxh // 50, maxh // 20 + 1)))
        if cur >= maxh:
            cur = rng.randint(0, maxh // 4)
    elif mode == "saw":
        cur = rng.randint(0, maxh) if i % 2 else rng.randint(0, maxh // 3)
    elif mode == "flat":
        r = rng.random()
        if r < 0.1:
            cur = min(maxh, cur + rng.randint(1, max(1, maxh // 10)))
        elif r < 0.5:
            cur = max(0, cur - rng.randint(0, max(1, maxh // 10)))
    elif mode == "bigfirst":
        if i < n // 4:
            cur = maxh if i % 2 else 0
        else:
            cur = rng.randint(0, max(1, maxh // 20))
    elif mode == "bigend":
        if i == n - 2:
            cur = 0
        elif i == n - 1:
            cur = maxh
        else:
            cur = rng.randint(0, max(1, maxh // 20))
    else:
        cur = rng.randint(0, maxh)
    h.append(cur)
climbs = sorted((h[i + 1] - h[i] for i in range(n - 1) if h[i + 1] > h[i]), reverse=True)
if k < 0:
    k = max(0, len(climbs) - 1)
need = sum(climbs[min(k, n):])
if emode == "half":
    E = need // 2
elif emode == "big":
    E = 10**12
elif emode == "need":
    E = need
elif emode == "needm1":
    E = max(0, need - 1)
elif emode == "tie":
    part = sorted((h[i + 1] - h[i] for i in range(n // 2) if h[i + 1] > h[i]), reverse=True)
    E = sum(part[min(k, n):])
else:
    E = int(emode)
k = min(k, n)
print(n, E, k)
print(" ".join(map(str, h)))
