import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, n = A[1], A[2]
q = n
top = {"tiny": 1, "small": 5, "big": 10**9, "wide": 10**9}.get(kind, rng.randint(2, 9) if n < 100 else 1000)
def score():
    if kind == "up":
        return rng.randint(0, top)
    if kind == "down":
        return rng.randint(-top, 0)
    if kind == "ends":
        return rng.choice([-top, top, 0])
    if kind == "wide":
        return rng.randint(-(top // n) - 1, top // n + 1)
    if kind == "big":
        return rng.choice([top, top, top, -1])
    return rng.randint(-top, top)
print(n, q, top)
print(*[score() for _ in range(n)])
for k in range(q):
    change = 0.0 if kind == "ask" else (0.7 if kind == "churn" else 0.3)
    if rng.random() < change and k + 1 < q:
        print(1, rng.randint(1, n), score())
        continue
    if n > 100 and kind != "short":
        l = rng.randint(1, n // 10)
        r = rng.randint(n - n // 10, n)
    else:
        l = rng.randint(1, n)
        r = rng.randint(l, n)
    g = rng.choice([0, top, rng.randint(0, top), rng.randint(0, top)])
    print(2, l, r, g)
