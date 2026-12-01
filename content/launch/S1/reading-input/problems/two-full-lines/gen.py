# Args: seed max_len exact. Prints 2 lines of printable text with spaces inside.
# exact = 1: both lines have exactly max_len characters; exact = 0: each line has 1 to max_len characters.
import random
import sys

args = sys.stdin.readline().split()
seed, ml, exact = int(args[0]), int(args[1]), int(args[2])
rng = random.Random(seed)
inner = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789,.!?'-:;()"
edge = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.!?"


def line(n):
    chars = []
    for i in range(n):
        if i == 0 or i == n - 1:
            chars.append(rng.choice(edge))
        elif rng.random() < 0.2:
            chars.append(" ")
        else:
            chars.append(rng.choice(inner))
    return "".join(chars)


for _ in range(2):
    print(line(ml if exact else rng.randint(1, ml)))
