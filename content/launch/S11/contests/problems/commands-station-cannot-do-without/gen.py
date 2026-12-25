import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, bits = A[1], A[2], A[3]
top = (1 << bits) - 1


def word():
    return rng.randint(0, top)


if kind == "random":
    c = [word() for _ in range(n)]
elif kind == "sparse":
    c = [sum(1 << b for b in rng.sample(range(bits), min(bits, rng.randint(1, 2)))) for _ in range(n)]
elif kind == "few":
    pool = [word() for _ in range(max(1, bits // 2))]
    c = []
    for _ in range(n):
        v = 0
        for p in rng.sample(pool, rng.randint(1, min(3, len(pool)))):
            v ^= p
        c.append(v)
elif kind == "independent":
    base = []
    for b in range(min(n, bits)):
        base.append((1 << b) | rng.randint(0, (1 << b) - 1))
    c = base + [0] * (n - len(base))
    rng.shuffle(c)
elif kind == "islands":
    half = bits // 2
    lone = [1 << b for b in range(half, bits)]
    mixed = [rng.randint(0, (1 << half) - 1) for _ in range(max(0, n - len(lone)))]
    c = (mixed + lone)[:n]
    rng.shuffle(c)
elif kind == "lastfix":
    base = [(1 << b) | (1 << (b + 1)) for b in range(bits - 1)]
    c = base[:n - 1]
    total = 0
    for v in c[len(c) // 2:]:
        total ^= v
    c = c + [total] + [0] * (n - len(c) - 1)
elif kind == "lateuse":
    base = [1 << b for b in range(bits)]
    used = 0
    for v in base[::2]:
        used ^= v
    c = [base[0]] * max(0, n - bits - 1) + base + [used]
    c = c[-n:]
elif kind == "pairs":
    c = []
    for b in range(bits):
        c += [1 << b, 1 << b]
    while len(c) < n:
        c.append(0)
    c = c[:n]
    if n > 3:
        c[n // 2] = 0
        rng.shuffle(c)
else:
    base = [(1 << b) | rng.randint(0, (1 << b) - 1) for b in range(bits)]
    lone = base[: bits // 3]
    rest = base[bits // 3:]
    c = list(lone)
    while len(c) < n:
        v = 0
        for p in rng.sample(rest, rng.randint(1, len(rest))):
            v ^= p
        c.append(v)
    c = c[:n]
    rng.shuffle(c)
print(len(c))
print(*c)
