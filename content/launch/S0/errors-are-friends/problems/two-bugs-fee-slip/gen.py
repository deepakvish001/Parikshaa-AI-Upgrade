# Args: seed length fmin fmax. Prints a name of that length (first letter capital) and a fee.
import random
import sys

args = sys.stdin.readline().split()
seed, length, fmin, fmax = (int(x) for x in args[:4])
rng = random.Random(seed)
low = "abcdefghijklmnopqrstuvwxyz"
name = rng.choice(low.upper()) + "".join(rng.choice(low) for _ in range(length - 1))
print(name, rng.randint(fmin, fmax))
