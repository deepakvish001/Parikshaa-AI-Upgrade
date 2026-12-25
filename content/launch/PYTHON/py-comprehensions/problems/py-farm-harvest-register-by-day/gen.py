import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
r, w = A[2], A[3]
if kind == "rect":
    rows = [[rng.randint(0, 9) for _ in range(w)] for _ in range(r)]
elif kind == "zeros":
    rows = [[rng.choice([0, 0, 1]) for _ in range(rng.randint(0, w))] for _ in range(r)]
elif kind == "empty":
    rows = [[] for _ in range(r)]
elif kind == "stairs":
    rows = [[rng.randint(0, 9) for _ in range(min(i + 1, w))] for i in range(r)]
elif kind == "onelong":
    rows = [[rng.randint(0, 9)] for _ in range(r)]
    rows[rng.randrange(r) if A[0] % 2 else r - 1] = [rng.randint(0, 9) for _ in range(w)]
elif kind == "onelongempty":
    rows = [[] for _ in range(r)]
    rows[0] = [rng.randint(0, 1000) for _ in range(w)]
else:
    rows = [[rng.randint(0, 1000) for _ in range(rng.randint(0, w))] for _ in range(r)]
print(r)
for row in rows:
    print(len(row), *row)
