import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, q, kind = A[1], A[2], A[3]
days = []
for _ in range(q):
    if kind == "small":
        days.append(rng.randint(-20, 20))
    elif kind == "mult":
        days.append(m * rng.randint(-5, 5))
    elif kind == "neg":
        days.append(-rng.randint(1, 2000000000))
    elif kind == "lim":
        days.append(rng.choice([-2147483648, 2147483647, -2147483647, -m, -m - 1, -m + 1, -1, 0]))
    else:
        days.append(rng.randint(-2147483648, 2147483647))
print(m, q)
print(*days)
