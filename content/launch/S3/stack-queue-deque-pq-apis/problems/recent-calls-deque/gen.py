# Args: seed n maxt W mode. Prints one test: "n W", then n non-decreasing call times in
# 1..maxt (maxt <= 2*10^9). W = 0 picks a random window in 1..maxt.
# Modes:
#   random - sorted random times
#   dup    - only a few different seconds, many calls in each
#   edge   - gaps of exactly W - 1, W and W + 1, so calls land right on the window edge
#   burst  - quiet stretches and sudden bursts of calls
#   same   - every call at the same second and W = 2*10^9 (the window holds the whole log)
#   big    - times near maxt, so front + W passes 2^31 - 1
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxt, w = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
if w == 0:
    w = rng.randint(1, maxt)
if mode == "same":
    w = 2 * 10**9
    times = [rng.randint(1, maxt)] * n
elif mode == "dup":
    pool = sorted(rng.sample(range(1, maxt + 1), min(maxt, rng.randint(2, 6))))
    times = sorted(rng.choice(pool) for _ in range(n))
elif mode == "big":
    lo = max(1, maxt - rng.randint(1, maxt // 4))
    times = sorted(rng.randint(lo, maxt) for _ in range(n))
elif mode in ("edge", "burst"):
    times, t = [], rng.randint(1, max(1, maxt // 10))
    for _ in range(n):
        times.append(min(t, maxt))
        if mode == "edge":
            t += rng.choice([0, 1, w - 1, w, w + 1, max(0, w - 2)])
        else:
            t += 0 if rng.random() < 0.7 else rng.randint(1, max(1, 3 * w))
else:
    times = sorted(rng.randint(1, maxt) for _ in range(n))
print(n, w)
print(" ".join(map(str, times)))
