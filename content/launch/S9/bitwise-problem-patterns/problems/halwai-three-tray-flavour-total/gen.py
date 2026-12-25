import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
top = 10**9
def one():
    if kind == "tiny":
        return rng.randint(0, 3)
    if kind == "small":
        return rng.randint(0, 31)
    if kind == "high":
        return rng.randint(top - 5, top)
    if kind == "powers":
        return 1 << rng.randint(0, 29)
    if kind == "full":
        return (1 << 29) - 1
    if kind == "top":
        return top
    return rng.randint(0, top)
a = [one() for _ in range(n)]
b = [one() for _ in range(n)]
c = [one() for _ in range(n)]
if kind == "same":
    v = rng.randint(1, 15)
    a, b, c = [v] * n, [v] * n, [v] * n
if kind == "emptya":
    a = [0] * n
if kind == "emptyc":
    c = [0] * n
if kind == "disjoint":
    a = [rng.randint(0, 7) for _ in range(n)]
    b = [8 * rng.randint(0, 7) for _ in range(n)]
    c = [63] * n
print(n)
print(*a)
print(*b)
print(*c)
