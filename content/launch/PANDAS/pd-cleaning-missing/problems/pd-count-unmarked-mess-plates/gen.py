import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, m, kind = A[1], A[2], A[3]
print(t)
for _ in range(t):
    n = m if kind == "full" else rng.randint(0, m)
    print(n)
    row = []
    for _ in range(n):
        if kind == "blank":
            row.append("-")
        elif kind == "filled":
            row.append(str(rng.randint(0, 9)))
        elif kind == "zeros":
            row.append(rng.choice(["0", "0", "0", "-"]))
        else:
            row.append(rng.choice(["-", "0", str(rng.randint(1, 9))]))
    print(*row)
