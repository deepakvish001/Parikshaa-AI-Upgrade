# Args: seed length m_low m_high. Prints a mobile number in [m_low, m_high] and a name of that length.
import random
import sys

args = sys.stdin.readline().split()
seed, length, lo, hi = int(args[0]), int(args[1]), int(args[2]), int(args[3])
rng = random.Random(seed)
low = "abcdefghijklmnopqrstuvwxyz"
name = rng.choice(low.upper()) + "".join(rng.choice(low) for _ in range(length - 1))
print(rng.randint(lo, hi), name)
