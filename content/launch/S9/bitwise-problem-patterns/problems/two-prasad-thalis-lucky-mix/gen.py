import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
top = 10**18
print(q)
for i in range(q):
    if kind == "small":
        a, b, k = rng.randint(0, 15), rng.randint(0, 15), rng.randint(0, 15)
    elif kind == "zero":
        a, b, k = rng.randint(0, 40), rng.randint(0, 40), 0
    elif kind == "done":
        a, b = rng.randint(0, 60), rng.randint(0, 60)
        k = a ^ b
    elif kind == "both":
        a, b, k = rng.choice([3, 7, 11, 15]), rng.choice([3, 7, 5, 13]), rng.randint(0, 3)
    elif kind == "gap":
        a = rng.randint(0, 7)
        b = rng.randint(20, 40)
        k = rng.randint(0, 31)
    elif kind == "any":
        a, b, k = (rng.randint(0, top) for _ in range(3))
    elif kind == "noshare":
        a = (1 << 59) - 1 - rng.randint(0, 5)
        b = (1 << 59) - 1 - rng.randint(0, 5)
        k = rng.randint(0, 7)
    elif kind == "full":
        a = top - rng.randint(0, 10)
        b = top - rng.randint(0, 10)
        k = (1 << 59) + (1 << 58) - 1
    elif kind == "lopsided":
        a = rng.randint(0, 1000)
        b = top - rng.randint(0, 1000)
        k = rng.randint(0, 1000)
    elif kind == "bigk":
        a, b = rng.randint(0, 1000), rng.randint(0, 1000)
        k = top - rng.randint(0, 1000)
    elif kind == "above":
        a = b = (1 << 59) - 1 - rng.randint(0, 3)
        k = rng.randint(1, 3)
    elif kind == "close":
        a = rng.randint(1, top // 2)
        b = a ^ rng.randint(0, 1023)
        k = rng.randint(0, 1023)
    print(a, b, k)
