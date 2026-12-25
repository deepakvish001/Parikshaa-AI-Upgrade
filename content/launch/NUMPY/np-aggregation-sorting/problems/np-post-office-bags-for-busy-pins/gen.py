import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


t, size, kind = A[1], A[2], A[3]
print(t)
for _ in range(t):
    n = size if kind in ("full", "distinct") else rng.randint(1, size)
    if kind == "distinct":
        pins = [100000 + 7 * x for x in perm(n)]
        k = rng.randint(1, 2)
    else:
        pool = [rng.randint(100000, 999999) for _ in range({"full": 300, "one": 1}.get(kind, 4))]
        pins = [rng.choice(pool) for _ in range(n)]
        k = {"full": rng.randint(4, 12), "one": rng.randint(1, n)}.get(kind, rng.randint(1, 3))
    print(n, k)
    print(*pins)
