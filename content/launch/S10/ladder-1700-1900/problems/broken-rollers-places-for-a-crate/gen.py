import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


kind, n = A[1], A[2]
small = n <= 100
q = rng.randint(3, 10) if small else 40000
if kind == "all":
    m = n
    b = perm(n)
elif kind == "comb":
    # every second roller breaks: a huge number of short runs
    b = list(range(2, n + 1, 2))
    rng.shuffle(b)
    m = len(b)
elif kind == "ends":
    m = max(1, n // 3)
    b = list(range(n, n - m, -1))
elif kind == "middle":
    # repaired in an order that keeps two long runs merging
    b = list(range(1, n + 1, 1000 if n > 2000 else 3))
    m = len(b)
elif kind == "few":
    m = rng.randint(1, min(3, n))
    b = rng.sample(range(1, n + 1), m)
else:
    m = rng.randint(1, n)
    b = rng.sample(range(1, n + 1), m)
print(n, m, q)
print(*b)
for i in range(q):
    t = rng.randint(0, m)
    if kind == "few" or i % 3 == 0:
        need = rng.randint(1, n)
    elif kind == "middle":
        need = rng.randint(1, min(n, 1000))
    else:
        need = rng.randint(1, min(n, 4))
    print(t, need)
