import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
if kind == "big":
    start = [rng.randint(900000000, 1000000000) for _ in range(n)]
elif kind == "poor":
    start = [rng.randint(0, 5) for _ in range(n)]
else:
    start = [rng.randint(0, 100) for _ in range(n)]
print(n, q)
print(*start)


def amount():
    if kind == "big":
        return rng.randint(500000000, 1000000000)
    return rng.randint(1, 5 if kind == "poor" else 80)


def request(tp, a=None):
    if tp == "A":
        return "A"
    if a is None:
        a = rng.randint(1, n)
    if tp == "D":
        return f"D {a} {amount()}"
    b = rng.choice([i for i in range(1, n + 1) if i != a])
    return f"T {a} {b} {amount()}"


for i in range(q):
    if kind == "audit":
        pair = [request("T"), "A"]
        if rng.random() < 0.5:
            pair.reverse()
        print(pair[0], "|", pair[1])
    elif kind == "same":
        a = rng.randint(1, n)
        print(request(rng.choice("DTT"), a), "|", request(rng.choice("DTT"), a))
    else:
        print(request(rng.choice("DDTTTA")), "|", request(rng.choice("DDTTTA")))
