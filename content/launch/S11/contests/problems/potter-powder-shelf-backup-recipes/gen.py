import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
full = (1 << m) - 1


def some(k):
    return sum(1 << j for j in rng.sample(range(m), k))


if kind == "random":
    c = [rng.randint(1, full) for _ in range(n)]
elif kind == "small":
    c = [some(rng.randint(1, min(3, m))) for _ in range(n)]
elif kind == "single":
    c = [1 << rng.randrange(m) for _ in range(n)]
elif kind == "twins":
    base = [some(rng.randint(1, m)) for _ in range(max(1, n // 2))]
    c = (base * 3)[:n]
elif kind == "distinct":
    c = rng.sample(range(1, full + 1), min(n, full))
elif kind == "pairs":
    c = [3 << j if j + 1 < m else (1 << j) | 1 for j in range(m)]
    c = [x & full or 1 for x in c][:n]
elif kind == "full":
    c = [full] * n
elif kind == "once":
    c = [1 << j for j in range(m)][:n]
else:
    c = [1 << j for j in range(m)] * 2
    c += [some(rng.randint(2, m)) for _ in range(max(0, n - len(c)))]
rng.shuffle(c)
print(len(c), m)
print(*c)
