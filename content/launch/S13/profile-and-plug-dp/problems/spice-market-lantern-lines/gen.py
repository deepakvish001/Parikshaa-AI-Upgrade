import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind, top = A[1], A[2], A[3], A[4]
share = {"open": 0.0, "few": 0.12, "some": 0.3, "many": 0.6}.get(kind, 0.2)
cost = [[0 if rng.random() < share else rng.randint(1, top) for _ in range(m)] for _ in range(n)]
if kind == "same":
    cost = [[0 if x == 0 else top for x in row] for row in cost]
elif kind == "two":
    cost = [[0 if x == 0 else rng.choice([1, top]) for x in row] for row in cost]
elif kind == "right":
    # cheap lanterns stand at the right ends of the rows
    cost = [[0 if x == 0 else (rng.randint(1, max(1, top // 10)) if j + 1 == m or cost[i][j + 1] == 0 else rng.randint(max(1, top // 2), top)) for j, x in enumerate(row)] for i, row in enumerate(cost)]
elif kind == "down":
    # cheap lanterns stand at the lower ends of the columns
    cost = [[0 if x == 0 else (rng.randint(1, max(1, top // 10)) if i + 1 == n or cost[i + 1][j] == 0 else rng.randint(max(1, top // 2), top)) for j, x in enumerate(row)] for i, row in enumerate(cost)]
elif kind == "board":
    cost = [[0 if (i + j) % 2 else rng.randint(1, top) for j in range(m)] for i in range(n)]
elif kind == "slant":
    # sacks on slanted lines: every row and column is cut at another place
    cost = [[0 if (i + 2 * j) % 5 == 0 else rng.randint(max(1, top // 2), top) for j in range(m)] for i in range(n)]
elif kind == "sacks":
    cost = [[0] * m for _ in range(n)]
print(n, m)
for row in cost:
    print(*row)
