# Args: seed n s amax [mode]. Prints one test: "n s" and n arrival times in 0..amax, never decreasing.
# Modes: random (default: sorted random times), same (everyone arrives together),
#        gaps (busy bursts with idle gaps between them), spread (each person comes at least s
#        after the one before, so nobody waits; needs n * s <= amax).
import random
import sys

args = sys.stdin.readline().split()
seed, n, s, amax = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
if mode == "same":
    v = rng.randint(0, amax)
    a = [v] * n
elif mode == "gaps":
    a, now = [], 0
    for _ in range(n):
        if rng.random() < 0.3:
            now += s * rng.randint(2, 6)
        else:
            now += rng.randint(0, max(0, s // 2))
        a.append(now)
    top = a[-1]
    if top > amax:
        a = [x * amax // top for x in a]
elif mode == "spread":
    room = (amax - n * s) // n if n * s <= amax else 0
    a, now = [], rng.randint(0, room)
    for _ in range(n):
        a.append(min(now, amax))
        now += s + rng.randint(0, room)
else:
    a = sorted(rng.randint(0, amax) for _ in range(n))
print(n, s)
print(" ".join(map(str, a)))
