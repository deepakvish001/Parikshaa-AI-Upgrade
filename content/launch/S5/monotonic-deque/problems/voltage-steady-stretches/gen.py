# Args: seed n d maxv [mode]. Prints one test: n readings in 0..maxv and the limit d.
# d < 0 means d = maxv (every stretch is steady).
# Modes: random (default), walk (a random walk with small steps: long steady stretches),
#        equal (one value), zigzag (low and high in turns), spikes (a calm walk with rare big spikes),
#        rising, falling.
# Mode ramps: long slow climbs that drop back, where the left end must creep forward one reading at a time.
import random
import sys

args = sys.stdin.readline().split()
seed, n, d, maxv = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
if d < 0:
    d = maxv
if mode == "ramps":
    period = max(2, 3 * d)
    v = [min(maxv, i % period) for i in range(n)]
elif mode == "walk" or mode == "spikes":
    x = rng.randint(0, maxv)
    v = []
    step = max(1, maxv // 200)
    for _ in range(n):
        x = min(maxv, max(0, x + rng.randint(-step, step)))
        if mode == "spikes" and rng.random() < 0.002:
            v.append(rng.choice([0, maxv]))
        else:
            v.append(x)
elif mode == "equal":
    v = [rng.randint(0, maxv)] * n
elif mode == "zigzag":
    a, b = rng.randint(0, maxv // 3), rng.randint(2 * maxv // 3, maxv)
    v = [a if i % 2 == 0 else b for i in range(n)]
elif mode == "rising":
    v = sorted(rng.randint(0, maxv) for _ in range(n))
elif mode == "falling":
    v = sorted((rng.randint(0, maxv) for _ in range(n)), reverse=True)
else:
    v = [rng.randint(0, maxv) for _ in range(n)]
print(n, d)
print(" ".join(map(str, v)))
