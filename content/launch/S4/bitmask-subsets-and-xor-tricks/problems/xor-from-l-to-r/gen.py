# Args: seed q maxv mode. Prints one test: q, then q lines "l r" with 1 <= l <= r <= maxv.
# Size: q is at most 2 * 10^4, and a line of 2 numbers near 10^18 is about 39 bytes, so the
# largest input is under 800 KB.
# Modes:
#   random - l and r uniform in 1..maxv, sorted
#   from1  - l = 1, r uniform (the answer is f(r))
#   single - l = r (the answer is l itself)
#   short  - r - l below 8, l uniform (every mod-4 pair shows up)
#   top    - l and r both in the last 1000 numbers below maxv
#   wide   - l small (1..10), r near maxv
#   mod    - l and r chosen so that (l - 1) mod 4 and r mod 4 cycle through all 16 pairs
import random
import sys

args = sys.stdin.readline().split()
seed, q, maxv = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
lines = []
for k in range(q):
    if mode == "from1":
        l, r = 1, rng.randint(1, maxv)
    elif mode == "single":
        l = r = rng.randint(1, maxv)
    elif mode == "short":
        l = rng.randint(1, maxv)
        r = min(maxv, l + rng.randint(0, 7))
    elif mode == "top":
        lo = max(1, maxv - 999)
        l, r = sorted((rng.randint(lo, maxv), rng.randint(lo, maxv)))
    elif mode == "wide":
        l, r = rng.randint(1, 10), rng.randint(max(1, maxv - 10), maxv)
        l = min(l, r)
    elif mode == "mod":
        a, b = k % 4, (k // 4) % 4
        base = rng.randint(0, max(0, maxv // 8 - 2)) * 4
        l = base + a + 1
        r = base + 4 + b
        if r > maxv:
            l, r = 1, maxv
    else:
        l, r = sorted((rng.randint(1, maxv), rng.randint(1, maxv)))
    lines.append(f"{l} {r}")
print(q)
print("\n".join(lines))
