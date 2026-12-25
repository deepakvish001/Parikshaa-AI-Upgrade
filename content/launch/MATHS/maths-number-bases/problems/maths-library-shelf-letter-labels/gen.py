import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
q = A[2]
names = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"


def write(v, k):
    s = ""
    while v:
        v -= 1
        s = names[v % k] + s
        v //= k
    return s


print(q)
for _ in range(q):
    k = rng.randint(2, 26)
    v = rng.randint(1, 800)
    d = rng.randint(-50, 50)
    if kind == "two":
        k, v, d = 2, rng.randint(1, 30), rng.randint(-10, 10)
    elif kind == "zero":
        d = -v + rng.randint(-2, 2)
    elif kind == "border":
        k = rng.randint(2, 6)
        start = sum(k**i for i in range(rng.randint(1, 4) + 1))
        v = start + rng.randint(0, 1)
        d = rng.randint(-2, 2)
    elif kind == "allz":
        k = rng.choice([2, 3, 26])
        v = sum(k**i for i in range(1, rng.randint(1, 3) + 1))
        d = rng.choice([1, -1, 0, k])
    elif kind == "big":
        v = rng.randint(1, 10**15)
        d = rng.randint(-10**15, 10**15)
    elif kind == "long":
        k = rng.choice([2, 2, 3])
        v = 10**15 - rng.randint(0, 100)
        d = rng.choice([0, 1, rng.randint(-10**15, 10**15), -v + 1])
    elif kind == "over32":
        v = rng.choice([2**31, 2**32, rng.randint(2**31, 10**15)])
        d = rng.randint(-5, 5)
    elif kind == "none":
        v = rng.randint(1, 10**15)
        d = -rng.randint(v - 1, v + 1)
        d = max(d, -10**15)
    print(k, write(v, k), d)
