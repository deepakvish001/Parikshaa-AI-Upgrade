import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind, k = A[1], A[2], A[3], A[4]
odds = {"free": "...!=", "differ": "!", "mostly": "!!!!!!.", "same": "====!.", "mix": "=!!!..", "all": "=!."}.get(kind, "!")
right = [[rng.choice(odds) for _ in range(m - 1)] for _ in range(n)]
down = [[rng.choice(odds) for _ in range(m)] for _ in range(n - 1)]
if kind == "columns":
    # no rule inside a row: every pattern of the border can happen
    right = [["."] * (m - 1) for _ in range(n)]
elif kind == "ladder":
    right = [["!" if i % 3 == 0 else "." for _ in range(m - 1)] for i in range(n)]
elif kind == "true":
    # signs read from a real planting, so at least one way exists
    a = [[rng.randint(1, 3) for _ in range(m)] for _ in range(n)]
    sign = lambda x, y: rng.choice([".", "=" if x == y else "!", "=" if x == y else "!"])
    right = [[sign(a[i][j], a[i][j + 1]) for j in range(m - 1)] for i in range(n)]
    down = [[sign(a[i][j], a[i + 1][j]) for j in range(m)] for i in range(n - 1)]
elif kind == "clash":
    right = [["="] * (m - 1) for _ in range(n)]
    down = [["="] * m for _ in range(n - 1)]
    down[-1][-1] = "!"
print(n, m, k)
if m > 1:
    for row in right:
        print("".join(row))
for row in down:
    print("".join(row))
