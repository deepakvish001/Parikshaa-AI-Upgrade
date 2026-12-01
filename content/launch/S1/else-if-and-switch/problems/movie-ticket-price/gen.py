# Args: seed [mode]. Prints "age d h" with 1 <= age <= 100, 1 <= d <= 7 and 9 <= h <= 23.
# Modes: any (default), edge (age next to a band edge: 11, 12, 59 or 60), late (h is 21, 22 or 23),
# high (age 90 to 100 and h 20 to 23: values near their maximum).
import random
import sys

args = sys.stdin.readline().split()
seed = int(args[0])
mode = args[1] if len(args) > 1 else "any"
rng = random.Random(seed)

age, d, h = rng.randint(1, 100), rng.randint(1, 7), rng.randint(9, 23)
if mode == "edge":
    age = rng.choice([11, 12, 59, 60])
elif mode == "late":
    h = rng.randint(21, 23)
elif mode == "high":
    age, h = rng.randint(90, 100), rng.randint(20, 23)
print(age, d, h)
