import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
top = 3 if kind == "tiny" else 10**5
def val():
    if kind == "big":
        return 10**5
    if kind == "neg":
        return rng.randint(-top, -1)
    return rng.randint(-top, top)
print(n, q)
print(*[val() for _ in range(n)])
print(*[val() for _ in range(n)])
for i in range(q):
    l = rng.randint(1, n)
    r = rng.randint(1, n)
    l, r = min(l, r), max(l, r)
    if kind in ("wide", "big"):
        l = rng.randint(1, max(1, n // 50))
        r = max(l, n - rng.randint(0, n // 50))
    k = rng.choice([1, 1, 2, 3, 4, 4])
    if i == q - 1:
        k = 4
    if k == 1:
        print(1, rng.randint(1, 2), l, r, val())
    elif k == 2:
        print(2, l, r)
    elif k == 3:
        print(3, rng.randint(1, 2), l, r)
    else:
        print(4, l, r)
