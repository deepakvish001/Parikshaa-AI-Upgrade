import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

size, kind = A[1], A[2]


def windows(count, gap, length, start=0):
    out, t = [], start
    for _ in range(count):
        s = t + rng.randint(1, gap)
        e = s + rng.randint(1, length)
        out.append((s, e))
        t = e
    return out


if kind == "small":
    a = windows(rng.randint(1, size), 3, 8)
    b = windows(rng.randint(1, size), 3, 8)
    setup, need = rng.randint(0, 3), rng.randint(1, 8)
elif kind == "tiny":
    a = windows(rng.randint(1, size), 2, 4)
    b = windows(rng.randint(1, size), 2, 4)
    setup, need = rng.randint(1, 3), rng.randint(1, 3)
elif kind == "same":
    a = windows(rng.randint(1, size), 3, 7)
    b = list(a)
    setup, need = rng.randint(0, 2), rng.randint(1, 10)
elif kind == "long":
    b = windows(size, 3, 6)
    a = [(0, b[-1][1] + 1)]
    setup, need = rng.randint(0, 2), rng.randint(1, 3 * size)
    if rng.random() < 0.5:
        a, b = b, a
elif kind == "nosetup":
    a = windows(rng.randint(1, size), 4, 6)
    b = windows(rng.randint(1, size), 4, 6)
    setup, need = 0, rng.randint(1, 12)
elif kind == "big":
    a = windows(size, 100, 40000, 1000)
    b = windows(size, 100, 40000, 1000)
    setup, need = rng.randint(0, 5000), rng.randint(10**8, 4 * 10**8)
elif kind == "never":
    a = windows(size, 9000, 40000)
    b = windows(size, 9000, 40000)
    setup, need = rng.randint(0, 100), 10**9
elif kind == "late":
    a = [(2 * i * 20000, 2 * i * 20000 + 30000) for i in range(size)]
    b = [(s + 5, e + 5) for s, e in a]
    setup = 29000
    need = 995 * size
elif kind == "onewide":
    b = windows(size, 40000, 9000)
    a = [(0, 10**9)]
    setup = 10
    need = sum(e - s - setup for s, e in b if e - s > setup) - 3
    if rng.random() < 0.5:
        a, b = b, a
print(len(a), len(b), setup, need)
for s, e in a + b:
    print(s, e)
