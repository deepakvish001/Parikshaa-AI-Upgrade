# Args: seed n maxload [mode]. Prints one test: n carts with loads 1..maxload and a direction.
# Modes: random (default), ties (few distinct loads, so equal clashes are common),
#        wall (a long line of east carts, then a few heavy west carts: many pops for one cart,
#              and many rounds for a round-by-round simulation),
#        apart (west carts first, then east carts: nothing ever meets),
#        waves (blocks of east carts followed by blocks of west carts).
import random
import sys

args = sys.stdin.readline().split()
seed, n, m = map(int, args[:3])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)


def load():
    return rng.randint(1, m)


a = []
if mode == "ties":
    vals = [rng.randint(1, m) for _ in range(3)]
    a = [rng.choice(vals) * rng.choice([1, -1]) for _ in range(n)]
elif mode == "wall":
    west = max(1, n // 50)
    a = [rng.randint(1, max(1, m // 2)) for _ in range(n - west)]
    a += [-m for _ in range(west)]
elif mode == "apart":
    k = rng.randint(0, n)
    a = [-load() for _ in range(k)] + [load() for _ in range(n - k)]
elif mode == "waves":
    while len(a) < n:
        sign = 1 if rng.random() < 0.5 else -1
        a += [sign * load() for _ in range(rng.randint(1, 6))]
    a = a[:n]
else:
    a = [load() * rng.choice([1, -1]) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
