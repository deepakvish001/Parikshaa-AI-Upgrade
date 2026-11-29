# Args: seed q mode. Prints one test.
# Modes:
#   small  - random positions, roll numbers 1..60 (all different), for the brute force
#   random - random positions anywhere in the line
#   front  - every student goes to position 1 (the most shifting for an array)
#   back   - every student goes to the end (p = i, like push_back)
#   middle - every student goes to the middle (the longest walk for a linked list)
#   near   - positions near the front or near the end, chosen at random
import random
import sys

args = sys.stdin.readline().split()
seed, q = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)

top = 60 if mode == "small" else 10 ** 6
rolls = rng.sample(range(1, top + 1), q)
lines = [str(q)]
for i in range(1, q + 1):
    if mode == "front":
        p = 1
    elif mode == "back":
        p = i
    elif mode == "middle":
        p = (i + 1) // 2
    elif mode == "near":
        p = rng.randint(1, min(i, 3)) if rng.random() < 0.5 else rng.randint(max(1, i - 2), i)
    else:
        p = rng.randint(1, i)
    lines.append(f"{p} {rolls[i - 1]}")
print("\n".join(lines))
