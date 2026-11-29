# Args: seed n [mode]. Prints one test.
# Modes: random (default), zheavy (about half the letters are 'z'), allz (every letter is 'z'),
#        endz (random, but the last letter is 'z'), alphabet (a to z again and again).
import random
import string
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
LOW = string.ascii_lowercase
if mode == "zheavy":
    s = "".join("z" if rng.random() < 0.5 else rng.choice(LOW) for _ in range(n))
elif mode == "allz":
    s = "z" * n
elif mode == "endz":
    s = "".join(rng.choice(LOW) for _ in range(n - 1)) + "z"
elif mode == "alphabet":
    s = "".join(LOW[i % 26] for i in range(n))
else:
    s = "".join(rng.choice(LOW) for _ in range(n))
print(s)
