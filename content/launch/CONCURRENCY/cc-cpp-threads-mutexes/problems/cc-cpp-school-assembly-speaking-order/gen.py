import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, n, kind = A[1], A[2], A[3]
print(t)
for _ in range(t):
    k = n if kind in ("rev", "sorted", "full") else rng.randint(1, n)
    order = list(range(k))
    if kind == "rev":
        order.reverse()
    elif kind != "sorted":
        rng.shuffle(order)
    print(k)
    for p in order:
        print(p, rng.randint(1, 999))
