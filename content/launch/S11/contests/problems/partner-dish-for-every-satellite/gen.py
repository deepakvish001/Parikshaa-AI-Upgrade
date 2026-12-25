import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, m, kind = A[1], A[2], A[3]
full = (1 << m) - 1
if kind == "equalw":
    w = [rng.choice([1, 7, 10**9])] * m
elif kind in ("big", "heavy"):
    w = [rng.randint(9 * 10**8, 10**9) for _ in range(m)]
elif kind == "powers":
    w = [1 << i for i in range(m)]
    rng.shuffle(w)
elif kind == "onebig":
    w = [1] * m
    w[rng.randrange(m)] = 10**9
else:
    w = arr(m, 1, 3)
if kind == "same":
    a = [rng.randint(0, full)] * n
elif kind == "zero":
    a = [0 if rng.random() < 0.8 else rng.randint(0, full) for _ in range(n)]
elif kind == "full":
    a = [full if rng.random() < 0.3 else rng.randint(0, full) for _ in range(n)]
elif kind == "nested":
    order = perm(m)
    a = []
    for _ in range(n):
        k = rng.randint(0, m)
        a.append(sum(1 << (b - 1) for b in order[:k]))
elif kind == "few":
    pool = arr(4, 0, full)
    a = [rng.choice(pool) for _ in range(n)]
elif kind == "heavy":
    a = []
    for _ in range(n):
        s = full
        for _ in range(rng.randint(1, max(1, m // 2))):
            s &= ~(1 << rng.randrange(m))
        a.append(s)
elif kind == "sparse":
    a = [(1 << rng.randrange(m)) | (1 << rng.randrange(m)) for _ in range(n)]
else:
    a = arr(n, 0, full)
print(n, m)
print(*w)
print(*a)
