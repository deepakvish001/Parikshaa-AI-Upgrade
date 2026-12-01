# Args: seed length [grade]. Prints a name of that length (first letter capital) and a grade A-F.
import random
import sys

args = sys.stdin.readline().split()
seed, length = int(args[0]), int(args[1])
rng = random.Random(seed)
grade = args[2] if len(args) > 2 else rng.choice("ABCDEF")
low = "abcdefghijklmnopqrstuvwxyz"
name = rng.choice(low.upper()) + "".join(rng.choice(low) for _ in range(length - 1))
print(name, grade)
