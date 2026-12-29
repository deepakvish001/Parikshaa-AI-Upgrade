import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
pool = {
    "mix": ["plain", "pair", "first", "tagged", "once"],
    "hook": ["tagged", "once", "tagged", "once", "pair"],
    "bad": ["pair", "tagged"],
}[kind]
def row():
    x = rng.random()
    a, b = rng.choice(["ravi", "mina", "x", "bus7"]), rng.choice(["1", "20", "ok", "b"])
    if x < 0.5:
        return a + "=" + b
    if x < 0.75:
        return rng.choice([a, "=" + b, a + "=", a + "==" + b, "=", "a=b=c"])
    return rng.choice([a, b])
print(q)
for _ in range(q):
    k = rng.randint(1, 8 if q > 100 else 4)
    print(rng.choice(pool), k, *[row() for _ in range(k)])
