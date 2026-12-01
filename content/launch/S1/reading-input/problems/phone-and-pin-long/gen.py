# Args: seed phone_lo phone_hi. Prints one line: a phone number from phone_lo to phone_hi and a random 6-digit PIN.
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi = int(args[0]), int(args[1]), int(args[2])
rng = random.Random(seed)
print(rng.randint(lo, hi), rng.randint(100000, 999999))
