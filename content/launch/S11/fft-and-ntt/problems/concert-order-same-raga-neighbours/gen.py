import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "ones":
    c = [1] * n
elif kind == "single":
    c = [n]
elif kind == "pairs":
    c = [2] * max(1, n // 2)
elif kind == "two":
    a = rng.randint(1, max(1, n - 1))
    c = [a, max(1, n - a)]
elif kind == "big":
    c = [1] * (n // 2) + [n - n // 2]
    rng.shuffle(c)
elif kind == "bigfirst":
    c = [n - n // 3] + [1] * (n // 3)
elif kind == "roots":
    size = int(n**0.5)
    c = [size] * (n // size)
else:
    c, left = [], n
    while left:
        x = rng.randint(1, min(left, rng.choice([2, 4, 30, 1000])))
        c.append(x)
        left -= x
print(len(c))
print(*c)
