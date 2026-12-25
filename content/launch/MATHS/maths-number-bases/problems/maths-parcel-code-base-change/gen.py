import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
q = A[2]
names = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ"


def write(v, a):
    s = ""
    while v:
        s = names[v % a] + s
        v //= a
    return s or "0"


print(q)
for _ in range(q):
    a, b = rng.randint(2, 36), rng.randint(2, 36)
    v = rng.randint(0, 2000)
    if kind == "zero":
        v = rng.choice([0, 0, 1, a, b, a - 1])
    elif kind == "binary":
        a, b = rng.choice([(2, 36), (36, 2), (2, 2), (10, 2), (2, 10)])
    elif kind == "letters":
        a, b = rng.randint(17, 36), rng.randint(17, 36)
    elif kind == "same":
        b = a
    elif kind == "powers":
        v = max(0, rng.choice([a, b]) ** rng.randint(0, 3) + rng.randint(-1, 1))
    elif kind == "big":
        v = rng.randint(10**14, 10**15)
    elif kind == "over32":
        v = rng.choice([2**31, 2**32, 2**31 - 1, 2**32 + 1, rng.randint(2**31, 10**15)])
    elif kind == "top":
        v, a = 10**15 - rng.randint(0, 3), 2
    print(a, b, write(v, a))
