# Args: seed n [mode]. Prints one test: n trains "HH:MM HH:MM" on one day.
# Modes: random (default), short (stays of 1..10 minutes), touch (chains where a train
#        arrives at the minute another leaves), allday (many trains stay 00:00-23:59),
#        late (every time from 14:40 on), rush (everything inside 08:00-09:00),
#        same (one train repeated).
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)


def hhmm(x):
    return f"{x // 60:02d}:{x % 60:02d}"


trains = []
if mode == "same":
    a = rng.randint(0, 1400)
    d = rng.randint(a + 1, 1439)
    trains = [(a, d)] * n
for k in range(n - len(trains)):
    if mode == "short":
        a = rng.randint(0, 1438)
        d = min(1439, a + rng.randint(1, 10))
    elif mode == "touch":
        a = rng.choice(range(0, 1430, 10))
        d = a + 10 * rng.randint(1, 3)
        d = min(d, 1439)
    elif mode == "allday":
        a, d = (0, 1439) if rng.random() < 0.3 else (rng.randint(0, 1438), 1439)
    elif mode == "late":
        a = rng.randint(880, 1438)
        d = rng.randint(a + 1, 1439)
    elif mode == "rush":
        a = rng.randint(480, 539)
        d = rng.randint(a + 1, 540)
    else:
        a = rng.randint(0, 1438)
        d = rng.randint(a + 1, 1439)
    trains.append((a, d))
rng.shuffle(trains)
print(n)
print("\n".join(f"{hhmm(a)} {hhmm(d)}" for a, d in trains))
