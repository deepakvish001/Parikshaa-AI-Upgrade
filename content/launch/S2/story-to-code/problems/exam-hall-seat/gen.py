# Args: seed h s q [mode]. Prints one test.
# Modes: random (default), ends (last or first seat of a hall), last (rolls in the last hall).
import random
import sys

args = sys.stdin.readline().split()
seed, h, s, q = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
rolls = []
for _ in range(q):
    if mode == "ends":
        hall = rng.randint(1, h)
        roll = hall * s if rng.random() < 0.6 else (hall - 1) * s + 1
    elif mode == "last":
        roll = rng.randint((h - 1) * s + 1, h * s)
    else:
        roll = rng.randint(1, h * s)
    rolls.append(roll)
print(h, s)
print(q)
print(" ".join(map(str, rolls)))
