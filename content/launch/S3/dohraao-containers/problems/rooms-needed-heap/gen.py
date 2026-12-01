# Args: seed n maxt mode. Prints one test: n, then n lines "s e" with 0 <= s < e <= maxt
# (maxt <= 10^6).
# Modes:
#   random - random starts, random lengths up to about maxt / 10
#   short  - short meetings, many of them back to back
#   touch  - chains where a meeting starts exactly when another ends
#   same   - only a few different start times, many equal starts
#   nested - meeting i runs from i to maxt, so all of them overlap (needs n <= maxt)
#   long   - long meetings: many rooms stay busy at once
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxt = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
ms = []
if mode == "touch":
    while len(ms) < n:
        t = rng.randint(0, maxt - 1)
        while t < maxt and len(ms) < n:
            e = min(maxt, t + rng.randint(1, max(1, maxt // 50)))
            ms.append((t, e))
            t = e
    rng.shuffle(ms)
elif mode == "nested":
    ms = [(i, maxt) for i in range(n)]
    rng.shuffle(ms)
else:
    starts = [rng.randint(0, maxt - 1) for _ in range(rng.randint(1, 4))]
    for _ in range(n):
        s = rng.choice(starts) if mode == "same" else rng.randint(0, maxt - 1)
        if mode == "short":
            ln = rng.randint(1, max(1, maxt // 1000))
        elif mode == "long":
            ln = rng.randint(maxt // 4 + 1, maxt)
        else:
            ln = rng.randint(1, max(1, maxt // 10))
        ms.append((s, min(maxt, s + ln)))
print(n)
print("\n".join(f"{s} {e}" for s, e in ms))
