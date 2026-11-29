# Args: seed len_red len_blue. Prints two names (first letter capital), one per line.
import random
import sys

args = sys.stdin.readline().split()
seed, l1, l2 = int(args[0]), int(args[1]), int(args[2])
rng = random.Random(seed)
low = "abcdefghijklmnopqrstuvwxyz"


def name(n):
    return rng.choice(low.upper()) + "".join(rng.choice(low) for _ in range(n - 1))


print(name(l1))
print(name(l2))
