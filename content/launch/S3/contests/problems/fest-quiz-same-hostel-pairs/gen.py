import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "random":
    rows = [(rng.randint(1, max(1, n // 3)), rng.randint(1, 3)) for _ in range(n)]
elif kind == "tiny":
    rows = [(rng.randint(1, 2), rng.randint(1, 2)) for _ in range(n)]
elif kind == "swap":
    rows = [rng.choice([(1, 2), (2, 1), (1, 1), (3, 2), (2, 3)]) for _ in range(n)]
elif kind == "onehostel":
    rows = [(7, i + 1) for i in range(n)]
elif kind == "onebranch":
    rows = [(rng.randint(1, 3), 5) for _ in range(n)]
elif kind == "alldiff":
    rows = [(i + 1, rng.randint(1, 4)) for i in range(n)]
elif kind == "two":
    rows = [(100000, rng.randint(99999, 100000)) for _ in range(n)]
else:
    rows = [(rng.randint(1, 100000), rng.randint(1, 100000)) for _ in range(n)]
rng.shuffle(rows)
print(n)
for r in rows:
    print(*r)
