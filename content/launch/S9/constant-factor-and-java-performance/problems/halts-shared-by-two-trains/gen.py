import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
m, q = A[2], A[3]
trains, asks = [], []


def pick(k, hi):
    return rng.sample(range(1, hi + 1), k)


if kind == "small":
    codes = rng.randint(3, 10)
    trains = [pick(rng.randint(1, codes), codes) for _ in range(m)]
elif kind == "mixed":
    sizes = [1] * m
    left = 50000 - m
    for i in range(min(m, 40)):
        add = rng.randint(0, left // 4)
        sizes[i] += add
        left -= add
    rng.shuffle(sizes)
    trains = [pick(k, 100000) if k > 50 else pick(k, 50) for k in sizes]
elif kind == "even":
    size = 50000 // m
    trains = [pick(size, 2 * size + 50) for _ in range(m)]
elif kind == "twin":
    trains = [list(range(1, 25001)), list(range(12501, 37501))]
elif kind == "fan":
    trains = [list(range(1, 25001))] + [[rng.randint(1, 50000)] for _ in range(m - 1)]
elif kind == "collide":
    trains = [pick(rng.randint(1, 8), 12) for _ in range(m)]
    for t in range(1, min(q // 2, m - 1000) + 1):
        asks.append((1, 1000 + t))
        asks.append((2, t))
m = len(trains)
while len(asks) < q:
    if kind == "twin":
        asks.append(rng.choice([(1, 2), (2, 1)]))
    elif kind == "fan":
        j = len(asks) % (m - 1) + 2
        asks.append((1, j))
    else:
        asks.append((rng.randint(1, m), rng.randint(1, m)))
asks = asks[:q]
print(m, len(asks))
for t in trains:
    print(len(t), *t)
for a, b in asks:
    print(a, b)
