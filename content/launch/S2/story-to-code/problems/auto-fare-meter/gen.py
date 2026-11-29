# Args: seed t dlo dhi wlo whi [mode]. Prints one test.
# Modes: random (default), border (distances just around 1500 + k * 1000, waits around 5),
#        short (every ride goes a little past 1500 m, so the last km is only partly used).
import random
import sys

args = sys.stdin.readline().split()
seed, t, dlo, dhi, wlo, whi = map(int, args[:6])
mode = args[6] if len(args) > 6 else "random"
rng = random.Random(seed)
lines = [str(t)]
for _ in range(t):
    if mode == "border":
        k = rng.randint(0, (dhi - 1500) // 1000 - 1)
        d = 1500 + 1000 * k + rng.choice([-1, 0, 1])
        d = max(dlo, min(dhi, d))
        w = rng.choice([4, 5, 6, rng.randint(wlo, whi)])
    elif mode == "short":
        k = rng.randint(0, (dhi - 1500) // 1000 - 1)
        d = 1500 + 1000 * k + rng.randint(1, 999)
        d = max(dlo, min(dhi, d))
        w = rng.randint(wlo, whi)
    else:
        d = rng.randint(dlo, dhi)
        w = rng.randint(wlo, whi)
    lines.append(f"{d} {w}")
print("\n".join(lines))
