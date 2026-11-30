# Args: seed n mode. Prints one test.
# Modes: random (classes 1..12, names of 1..10 letters), few (only classes 1 and 2: long runs of equal keys),
# oneclass (every child in one class), revnames (inside each class the names fall in dictionary order,
# so sorting by name breaks the answer), dupnames (names from a set of 4, many repeats),
# grouped (the input is already grouped by class).
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
L = "abcdefghijklmnopqrstuvwxyz"


def name():
    return "".join(rng.choice(L) for _ in range(rng.randint(1, 10)))


if mode == "few":
    p = [(name(), rng.randint(1, 2)) for _ in range(n)]
elif mode == "oneclass":
    c = rng.randint(1, 12)
    p = [(name(), c) for _ in range(n)]
elif mode == "dupnames":
    pool = [name() for _ in range(4)]
    p = [(rng.choice(pool), rng.randint(1, 12)) for _ in range(n)]
elif mode == "revnames":
    p = [(name(), rng.randint(1, 12)) for _ in range(n)]
    names = sorted((q[0] for q in p), reverse=True)
    p = [(names[i], p[i][1]) for i in range(n)]
else:
    p = [(name(), rng.randint(1, 12)) for _ in range(n)]
    if mode == "grouped":
        p.sort(key=lambda q: q[1])
print(n)
print("\n".join(f"{a} {b}" for a, b in p))
