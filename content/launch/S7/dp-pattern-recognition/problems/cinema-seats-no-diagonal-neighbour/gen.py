import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

mr, mc = A[1], A[2]
r = rng.randint(1, mr)
c = rng.randint(1, mc)
if A[0] >= 40:
    r, c = mr, mc
# Args: seed maxr maxc [kind]. kind: broken (a third broken), peak (one great seat in the
# middle of four good diagonal ones), triple (rows that tempt three side by side), turns
# (good and poor rows: no rule between seats in front), flat (every seat 1000).
if len(A) > 3:
    kind = A[3]
    print(r, c)
    for i in range(r):
        if kind == "broken":
            row = [-1 if rng.random() < 0.34 else rng.randint(0, 1000) for _ in range(c)]
        elif kind == "peak":
            row = [(1000 if j % 4 == 1 else rng.randint(0, 9)) if i % 3 == 1 else
                   (600 if j % 4 in (0, 2) else rng.randint(0, 9)) for j in range(c)]
        elif kind == "triple":
            row = [rng.randint(900, 1000) for _ in range(c)]
            row[rng.randrange(c)] = -1
        elif kind == "turns":
            row = [rng.randint(900, 1000) if i % 2 == 0 else rng.randint(500, 600) for _ in range(c)]
        else:
            row = [1000] * c
        print(*row)
    sys.exit()
print(r, c)
for _ in range(r):
    print(*[(-1 if rng.random() < 0.15 and A[0] < 50 else rng.randint(0, 1000 if A[0] >= 40 else 20)) for _ in range(c)])
