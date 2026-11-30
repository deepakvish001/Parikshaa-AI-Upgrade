# Args: seed nlo nhi [mode]. Prints "n r c" with nlo <= n <= nhi and 1 <= r, c <= n.
# Modes: any (default), corner (r and c both at an end), edge (exactly one of r, c at an end, when n >= 3),
# inside (neither at an end, when n >= 3), wall (r or c is 1 or n).
import random
import sys

args = sys.stdin.readline().split()
seed, nlo, nhi = (int(x) for x in args[:3])
mode = args[3] if len(args) > 3 else "any"
rng = random.Random(seed)
n = rng.randint(nlo, nhi)


def mid():
    return rng.randint(2, n - 1) if n >= 3 else rng.randint(1, n)


def end():
    return rng.choice([1, n])


if mode == "corner":
    r, c = end(), end()
elif mode == "edge" and n >= 3:
    if rng.random() < 0.5:
        r, c = end(), mid()
    else:
        r, c = mid(), end()
elif mode == "inside" and n >= 3:
    r, c = mid(), mid()
elif mode == "wall":
    r, c = end(), rng.randint(1, n)
    if rng.random() < 0.5:
        r, c = c, r
else:
    r, c = rng.randint(1, n), rng.randint(1, n)
print(n, r, c)
