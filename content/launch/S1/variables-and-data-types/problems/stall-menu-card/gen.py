# Args: seed length price_low price_high. Prints one dish: name (first letter capital), price, V or N.
import random
import sys

args = sys.stdin.readline().split()
seed, length, lo, hi = int(args[0]), int(args[1]), int(args[2]), int(args[3])
rng = random.Random(seed)
low = "abcdefghijklmnopqrstuvwxyz"
name = rng.choice(low.upper()) + "".join(rng.choice(low) for _ in range(length - 1))
print(name, rng.randint(lo, hi), rng.choice("VN"))
