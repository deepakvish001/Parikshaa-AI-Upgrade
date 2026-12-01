# Args: seed n maxstay [mode]. Prints one test: n, the entry times, the exit times.
# Modes: random (default: stay 0..maxstay), edges (stays close to 0, 60, 90, 120, ...),
#        cross (the car comes in late in an hour, so the stay crosses one or more hour marks).
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxstay = map(int, args[:3])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)


def hhmm(x):
    return f"{x // 60:02d}:{x % 60:02d}"


enter, leave = [], []
for _ in range(n):
    if mode == "edges":
        base = rng.choice([0, 60, 90, 120, 150, 180, 600, 1380])
        stay = max(0, min(base + rng.choice([-1, 0, 1]), maxstay))
    else:
        stay = rng.randint(0, maxstay)
    stay = min(stay, 1439)
    if mode == "cross":
        hour = rng.randint(0, (1439 - stay) // 60)
        start = min(hour * 60 + rng.randint(40, 59), 1439 - stay)
    else:
        start = rng.randint(0, 1439 - stay)
    enter.append(hhmm(start))
    leave.append(hhmm(start + stay))
print(n)
print(" ".join(enter))
print(" ".join(leave))
