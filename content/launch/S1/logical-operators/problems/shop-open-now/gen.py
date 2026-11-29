# Args: seed [mode]. Prints "o c t", 3 hours from 0 to 23 with o != c.
# Modes: any (default), day (o < c), night (o > c), edges (each hour is near 0 or near 23, or next to o or c).
import random
import sys

args = sys.stdin.readline().split()
seed = int(args[0])
mode = args[1] if len(args) > 1 else "any"
rng = random.Random(seed)
while True:
    if mode == "edges":
        o = rng.choice([0, 1, 22, 23])
        c = rng.choice([0, 1, 22, 23])
    else:
        o, c = rng.randint(0, 23), rng.randint(0, 23)
    if o == c:
        continue
    if mode == "day" and o > c:
        continue
    if mode == "night" and o < c:
        continue
    break
if mode == "edges":
    t = rng.choice([o, c, (o + 23) % 24, (c + 23) % 24, 0, 23])
else:
    t = rng.randint(0, 23)
print(o, c, t)
