# Args: seed t wlo whi hlo hhi. Prints one test: t boxes, each width in wlo..whi and height in hlo..hhi.
import random
import sys

seed, t, wlo, whi, hlo, hhi = map(int, sys.stdin.readline().split()[:6])
rng = random.Random(seed)
lines = [str(t)]
for _ in range(t):
    lines.append(f"{rng.randint(wlo, whi)} {rng.randint(hlo, hhi)}")
print("\n".join(lines))
