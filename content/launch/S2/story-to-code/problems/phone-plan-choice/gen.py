# Args: seed dlo dhi mlo mhi pct [mode]. Prints one test: "d m" and 30 values 0/1.
# pct is the chance (0..100) that a day has data. Modes: random (default),
# same (m is set to d * data days, so the bills tie), near (m is the daily bill plus or minus 1).
import random
import sys

args = sys.stdin.readline().split()
seed, dlo, dhi, mlo, mhi, pct = map(int, args[:6])
mode = args[6] if len(args) > 6 else "random"
rng = random.Random(seed)
while True:
    used = [1 if rng.randint(1, 100) <= pct else 0 for _ in range(30)]
    d = rng.randint(dlo, dhi)
    days = sum(used)
    if mode == "same":
        m = d * days
    elif mode == "near":
        m = d * days + rng.choice([-1, 1])
    else:
        m = rng.randint(mlo, mhi)
    if 1 <= m <= 10**9:
        break
print(d, m)
print(" ".join(map(str, used)))
