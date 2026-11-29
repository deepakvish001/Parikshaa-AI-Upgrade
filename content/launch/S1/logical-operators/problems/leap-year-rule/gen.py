# Args: seed lo hi [mode]. Prints one year y with lo <= y <= hi.
# Modes: any (default), by4 (divisible by 4 but not by 100), cent (divisible by 100 but not by 400),
# by400 (divisible by 400), plain (not divisible by 4).
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi = (int(x) for x in args[:3])
mode = args[3] if len(args) > 3 else "any"
rng = random.Random(seed)
step = {"by4": 4, "cent": 100, "by400": 400}.get(mode, 1)
while True:
    k = rng.randint((lo + step - 1) // step, hi // step)
    y = k * step
    if y < lo or y > hi:
        continue
    if mode == "by4" and y % 100 == 0:
        continue
    if mode == "cent" and y % 400 == 0:
        continue
    if mode == "plain" and y % 4 == 0:
        continue
    break
print(y)
