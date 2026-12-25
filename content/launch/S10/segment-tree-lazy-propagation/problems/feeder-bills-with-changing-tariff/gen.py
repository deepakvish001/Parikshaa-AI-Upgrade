import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
top = 3 if kind == "tiny" else 1000
def val():
    return top if kind == "big" else rng.randint(0, top)
print(n, q)
print(*[val() for _ in range(n)])
for i in range(q):
    l = rng.randint(1, n)
    r = rng.randint(1, n)
    l, r = min(l, r), max(l, r)
    if kind in ("wide", "big"):
        l = rng.randint(1, max(1, n // 50))
        r = max(l, n - rng.randint(0, n // 50))
    k = rng.choice([1, 2, 3, 3, 4, 4])
    if kind == "big":
        k = rng.choice([1, 3, 3, 3, 4])
        if i == 0:
            k = 2
    if i == q - 1:
        k = 4
    if k == 1:
        print(1, l, r, val())
    elif k == 2:
        print(2, 10 if kind == "big" else rng.randint(0, 3 if kind == "tiny" else 10))
    elif k == 3:
        print(3, 10 if kind == "big" else rng.randint(1, 10))
    else:
        print(4, l, r)
