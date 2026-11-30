# Args: seed t blo bhi elo ehi [mode]. Prints one test: t, then t lines "b e" with b in blo..bhi and e in elo..ehi.
# Modes: random (default); neg (b is made negative); zero (every third e is 0).
import random
import sys

args = sys.stdin.readline().split()
seed, t, blo, bhi, elo, ehi = map(int, args[:6])
mode = args[6] if len(args) > 6 else "random"
rng = random.Random(seed)
lines = [str(t)]
for k in range(t):
    b = rng.randint(blo, bhi)
    e = rng.randint(elo, ehi)
    if mode == "neg":
        b = -abs(b) if b != 0 else -1
    elif mode == "zero" and k % 3 == 0:
        e = 0
    lines.append(f"{b} {e}")
print("\n".join(lines))
