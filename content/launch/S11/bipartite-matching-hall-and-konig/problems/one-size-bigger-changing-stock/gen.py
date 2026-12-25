import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
big = 10 ** 6
def one():
    if kind == "big":
        return rng.randint(big - 5, big), rng.randint(0, 5)
    if kind == "balanced":
        return rng.randint(0, 3), rng.randint(0, 3)
    if kind == "sparse":
        return (rng.randint(5, 9), 0) if rng.random() < 0.25 else (0, rng.randint(0, 3))
    if kind == "wide":
        return rng.randint(0, big), rng.randint(0, big)
    return rng.randint(0, 9), rng.randint(0, 9)
if kind == "all":
    p, c = [big] * n, [0] * n
elif kind == "chain":
    p, c = [7] * n, [7] * n
else:
    first = [one() for _ in range(n)]
    p, c = [a for a, _ in first], [b for _, b in first]
print(n, q)
print(*p)
print(*c)
for i in range(q):
    if kind == "all":
        print(rng.randint(1, n), big, 0)
    elif kind == "chain":
        print(1 if i % 2 == 0 else n, 7 + (7 if i % 4 == 0 else 0), 0 if i % 4 == 2 else 7)
    else:
        print(rng.randint(1, n), *one())
