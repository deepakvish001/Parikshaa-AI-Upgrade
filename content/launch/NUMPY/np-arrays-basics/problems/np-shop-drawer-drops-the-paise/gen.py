import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, hi, m, kind = A[1], A[2], A[3], A[4]
print(t)
for _ in range(t):
    n = rng.randint(1, hi) if kind != "full" else hi
    print(n)
    row = []
    for _ in range(n):
        v = rng.randint(-4 * m, 4 * m)
        if kind == "plus":
            v = abs(v)
        if kind == "minus":
            v = -abs(v)
        if kind == "paise":
            v = rng.choice([3, -3, 2, -2, 1, -1])
        row.append("%.2f" % (v / 4))
    print(*row)
