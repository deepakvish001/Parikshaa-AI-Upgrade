import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
c = rng.randint(2, 10)
if kind in ("ten", "odd", "over"):
    c = 10
if kind == "two":
    c = 2
def load():
    if kind == "over":
        return rng.choice((0, c - 1, 6, 6))
    if kind == "odd":
        return rng.choice((3, 4, 7))
    if kind == "zero":
        return rng.choice((0, 0, 0, 1))
    if kind == "full":
        return rng.choice((c, 10, 0, 1))
    if kind == "exact":
        return rng.choice((c // 2, c - c // 2))
    return rng.randint(0, c - 1)
w = [load() for _ in range(n)]
print(n, q, c)
print(*w)
for t in range(q):
    if t < q - 1 and rng.random() < 0.3:
        print(1, rng.randint(1, n), load())
    else:
        l = rng.randint(1, n)
        r = rng.randint(l, n)
        if n > 100 and kind != "mix":
            l, r = rng.randint(1, 3), n - rng.randint(0, 2)
        print(2, l, r, rng.randint(0, c - 1))
