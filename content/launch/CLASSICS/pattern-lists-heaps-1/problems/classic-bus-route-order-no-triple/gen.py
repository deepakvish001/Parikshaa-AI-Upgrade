import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
hi = A[2] if len(A) > 2 else 7
if kind == "random":
    v = [rng.randint(0, hi) for _ in range(3)]
elif kind == "dominant":
    x, y = rng.randint(0, 2), rng.randint(0, 2)
    v = [min(hi, 2 * (x + y + 1) + rng.randint(1, 3)), x, y]
elif kind == "edge":
    x, y = rng.randint(0, 2), rng.randint(0, 1)
    v = [2 * (x + y + 1) + rng.randint(-1, 1), x, y]
elif kind == "equal":
    k = rng.randint(1, hi)
    v = [k, k, k]
elif kind == "zero":
    v = [rng.randint(1, hi), rng.randint(0, hi), 0]
elif kind == "near":
    v = [hi - rng.randint(0, 1) for _ in range(3)]
elif kind == "bigdom":
    v = [hi, hi // 8, hi // 9]
elif kind == "tight":
    x = hi // 2 - 1
    v = [hi, x // 2, x - x // 2]
elif kind == "twobig":
    v = [hi, hi, 1]
else:
    v = [hi, hi, hi]
if sum(v) == 0:
    v = [1, 0, 0]
rng.shuffle(v)
print(*v)
