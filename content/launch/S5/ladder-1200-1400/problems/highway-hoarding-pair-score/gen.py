# Args: seed n k xmax [mode]. Prints one test: n hoardings at increasing positions in 0..xmax.
# Modes: random (default), dim (every brightness negative), wide (k covers the whole road, so a
#        backward scan checks every earlier hoarding), exact (positions on a grid of step k, so many
#        pairs are exactly k apart), bright (very bright hoardings far apart: scores near 3 * 10^9),
#        sparse (gaps mostly bigger than k: few or no allowed pairs), falling (h - x keeps falling,
#        so the deque grows long and many hoardings leave it from the front).
import random
import sys

args = sys.stdin.readline().split()
seed, n, k, xmax = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
B = 10**9
if mode == "exact":
    start = rng.randint(0, max(0, xmax - k * (n - 1)))
    x = [start + k * i for i in range(n)]
elif mode == "sparse":
    x, cur = [], rng.randint(0, 5)
    for _ in range(n):
        x.append(cur)
        cur += k + rng.randint(1, 3) if rng.random() < 0.9 else rng.randint(1, k)
    if x[-1] > xmax:
        x = [v * xmax // x[-1] if x[-1] else v for v in x]
        x = sorted(set(x))
        while len(x) < n:
            x.append(x[-1] + 1)
else:
    x = sorted(rng.sample(range(0, xmax + 1), n))
if mode == "wide":
    k = B
if mode == "dim":
    h = [-rng.randint(1, B) for _ in range(n)]
elif mode == "bright":
    h = [rng.randint(B - 1000, B) for _ in range(n)]
elif mode == "falling":
    h = [max(-B, min(B, -x[i] // 2 - rng.randint(0, 10))) for i in range(n)]
else:
    h = [rng.randint(-B, B) for _ in range(n)]
n = len(x)
print(n, k)
print(" ".join(map(str, x)))
print(" ".join(map(str, h)))
