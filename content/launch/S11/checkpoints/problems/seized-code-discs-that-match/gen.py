import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
small = kind.startswith("s_")
BIG = 10**9
def image(base, k):
    m = len(base)
    s, c, step = rng.randrange(m), rng.randrange(k), rng.choice((1, -1))
    return [(base[(s + step * t) % m] + c) % k for t in range(m)]
discs = []
k = 3
if kind in ("s_random", "s_family", "s_two", "s_mirror", "s_flat"):
    k = {"s_random": rng.randint(2, 6), "s_family": rng.randint(3, 9), "s_two": 2,
         "s_mirror": rng.randint(5, 9), "s_flat": 5}[kind]
    bases = [[rng.randrange(k) for _ in range(rng.randint(1, 6))] for _ in range(rng.randint(1, 3))]
    for _ in range(n):
        if kind == "s_random":
            discs.append([rng.randrange(k) for _ in range(rng.randint(1, 4))])
        elif kind == "s_mirror":
            b = rng.choice(bases)
            discs.append(image(b, k) if rng.random() < 0.6 else image([(-x) % k for x in b], k))
        elif kind == "s_flat":
            discs.append([rng.randrange(k)] * rng.randint(1, 4))
        else:
            discs.append(image(rng.choice(bases), k))
elif kind == "s_ties":
    k = 4
    base = [0, 1, 0, 2, 0, 1, 0, 3]
    for i in range(n):
        d = [0]
        steps = base if i % 2 else [0, 2, 0, 1, 0, 1, 0, 3]
        for x in steps[:-1]:
            d.append((d[-1] + x) % k)
        discs.append(image(d, k))
elif kind == "many":
    k = 10**7
    bases = [[rng.randrange(k) for _ in range(5)] for _ in range(300)]
    discs = [image(rng.choice(bases), k) for _ in range(n)]
elif kind == "long":
    k = 10**7
    base = [rng.randrange(k) for _ in range(100000 // n)]
    discs = [image(base, k) for _ in range(n)]
elif kind == "lengths":
    k = 7
    left, m = 100000, 1
    while left >= m:
        base = [rng.randrange(k) for _ in range(m)]
        discs.append(base)
        left -= m
        if left >= m:
            discs.append(image(base, k))
            left -= m
        m += 1
elif kind == "one_shape":
    k = 10
    discs = [[rng.randrange(k)] for _ in range(n)]
elif kind == "periodic":
    k = 10**7
    m = 100000 // n
    base = [(t % 2) * (k - 1) for t in range(m)]
    discs = [image(base, k) for _ in range(n)]
elif kind == "ties_long":
    k = 5
    d = [0]
    for t in range(100000 // n - 1):
        d.append((d[-1] + (1 if t % 97 == 96 else 0)) % k)
    discs = [image(d, k) for _ in range(n)]
elif kind == "pairs_small":
    k = 1000
    for _ in range(n // 2):
        base = [rng.randrange(k) for _ in range(4)]
        discs.append(base)
        discs.append(image(base, k))
print(len(discs), k)
for d in discs:
    print(len(d), *d)
