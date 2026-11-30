# Args: seed n mode. Prints one test: n different names of 1 or 2 capital letters, n <= 8.
# Modes:
#   random - names of 1 or 2 letters, shuffled
#   long   - every name has 2 letters (the largest output), shuffled
#   short  - every name has 1 letter, shuffled
#   prefix - pairs like K and KM, so one name is the start of another, shuffled
#   sorted - random names given already in dictionary order
#   desc   - random names given in falling order (the last order)
import random
import string
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
L = string.ascii_uppercase


def name(length):
    return "".join(rng.choice(L) for _ in range(length))


names = set()
if mode == "prefix":
    while len(names) < n:
        c = rng.choice(L)
        names.add(c)
        if len(names) < n:
            names.add(c + rng.choice(L))
else:
    while len(names) < n:
        if mode == "long":
            names.add(name(2))
        elif mode == "short":
            names.add(name(1))
        else:
            names.add(name(rng.randint(1, 2)))
names = list(names)
rng.shuffle(names)
if mode == "sorted":
    names.sort()
elif mode == "desc":
    names.sort(reverse=True)
print(n)
print(" ".join(names))
