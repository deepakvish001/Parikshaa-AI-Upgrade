# Args: seed n w maxg [mode]. Prints one test: n announcements, gaps in 0..maxg, loudness in 1..120.
# w < 0 means w = the total time (every earlier announcement stays in the window).
# Modes: random (default), burst (runs of gap 0, then a long gap: many leave the window at once),
#        falling (loudness falls, so the deque keeps growing), rising, equal (one loudness),
#        step (every gap is maxg and w is a multiple of maxg: many differences are exactly w),
#        quiet (loudness only 1..3: many ties).
# Mode echo: a loud one, then an almost as loud one that must take over when the first leaves (maxg > 0).
import random
import sys

args = sys.stdin.readline().split()
seed, n, w, maxg = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)


g = []
for i in range(n):
    if mode == "burst":
        g.append(maxg if rng.random() < 0.15 else 0)
    elif mode == "step":
        g.append(maxg)
    else:
        g.append(rng.randint(0, maxg))
if mode == "falling":
    v = sorted((rng.randint(1, 120) for _ in range(n)), reverse=True)
elif mode == "rising":
    v = sorted(rng.randint(1, 120) for _ in range(n))
elif mode == "equal":
    v = [rng.randint(1, 120)] * n
elif mode == "quiet":
    v = [rng.randint(1, 3) for _ in range(n)]
else:
    v = [rng.randint(1, 120) for _ in range(n)]
if mode == "echo":
    g = [maxg] * n
    period = w // maxg + 2
    v = [120 if i % period == 0 else 119 if i % period == 1 else rng.randint(1, 50) for i in range(n)]
if w < 0:
    w = min(10**7, sum(g))
if mode == "step" and maxg > 0:
    w = (w // maxg) * maxg
print(n, w)
print(" ".join(map(str, g)))
print(" ".join(map(str, v)))
