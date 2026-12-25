import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, q, kind = A[1], A[2], A[3], A[4]


def gate():
    if kind == "narrow":
        a = rng.randint(1, k)
        return a, min(k, a + rng.randint(0, 2)), rng.randint(1, k)
    if kind == "wide":
        a = rng.randint(1, max(1, k // 10))
        b = rng.randint(max(a, k - k // 10), k)
        return a, b, rng.randint(1, k)
    if kind == "loop":
        a = rng.randint(1, k)
        b = rng.randint(a, k)
        return a, b, rng.randint(a, b)
    a = rng.randint(1, k)
    b = rng.randint(1, k)
    return min(a, b), max(a, b), rng.randint(1, k)


share = {"drives": 0.01, "blocks": 0.3}.get(kind, 0.5)
long_drive = A[5]
print(n, k, q)
for _ in range(n):
    print(*gate())
for j in range(q):
    if j < q - 1 and rng.random() < share:
        i = rng.randint(1, n)
        print(1, i, *gate())
    else:
        if long_drive:
            l = rng.randint(1, max(1, n // 100))
            r = n - rng.randint(0, n // 100)
            if l > r:
                l = r
        else:
            l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
        print(2, l, r, rng.randint(1, k))
