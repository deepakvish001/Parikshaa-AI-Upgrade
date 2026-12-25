import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, q, kind = A[1], A[2], A[3]
hi = 10 ** 15
print(m if kind != "onestop" else 1, q)
out = []
for i in range(q):
    if kind == "small":
        out.append(rng.randint(-2 * m, 2 * m))
    elif kind == "back":
        out.append(-rng.randint(1, 3 * m))
    elif kind == "exact":
        out.append(m * rng.randint(-3, 3))
    elif kind == "huge":
        out.append(rng.randint(hi // 2, hi) if i % 2 == 0 else -rng.randint(hi // 2, hi))
    elif kind == "drift":
        out.append(-hi + rng.randint(0, 9))
    else:
        out.append(rng.randint(-hi, hi))
print(*out)
