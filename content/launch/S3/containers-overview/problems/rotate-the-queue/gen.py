# Args: seed n m mode. Prints one test.
# Modes: random (k up to 10^18), small (k up to 3n), zero (every k is 0), multiple (every k is a multiple of n),
# int32 (k just above or below 2^31 and 2^32), huge (k near 10^18, so the plain sum passes 2^64).
# Names: 1..6 random lowercase letters.
import random
import sys

args = sys.stdin.readline().split()
seed, n, m = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
letters = "abcdefghijklmnopqrstuvwxyz"
names = ["".join(rng.choice(letters) for _ in range(rng.randint(1, 6))) for _ in range(n)]
ks = []
for _ in range(m):
    if mode == "small":
        ks.append(rng.randint(0, 3 * n))
    elif mode == "zero":
        ks.append(0)
    elif mode == "multiple":
        ks.append(n * rng.randint(0, 10**18 // n))
    elif mode == "int32":
        ks.append(rng.choice([2**31, 2**32]) + rng.randint(-5, 5) * rng.randint(1, n))
    elif mode == "huge":
        ks.append(10**18 - rng.randint(0, 10**6))
    else:
        ks.append(rng.randint(0, 10**18))
print(n, m)
print(" ".join(names))
print(" ".join(map(str, ks)))
