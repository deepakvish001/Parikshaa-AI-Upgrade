# Args: seed lo hi. Prints one line: a random capital letter, a space, a roll number from lo to hi.
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi = int(args[0]), int(args[1]), int(args[2])
rng = random.Random(seed)
print(rng.choice("ABCDEFGHIJKLMNOPQRSTUVWXYZ"), rng.randint(lo, hi))
