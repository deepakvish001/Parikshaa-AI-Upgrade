# Args: seed n walk hi | seed mode. Modes: poorhall (one hall worth nothing), lastday (the third hall pays
# only on the last day), stay (walking very dear), tempt (each day another hall is slightly better).
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

if isinstance(A[1], str):
    n = 50000
    walk = {"poorhall": 9000, "lastday": 3000, "stay": 10000, "tempt": 500}[A[1]]
    poor = rng.randrange(3)
    rows = []
    for i in range(n):
        if A[1] == "poorhall":
            row = [rng.randint(5000, 10000) for _ in range(3)]
            row[poor] = 0
        elif A[1] == "lastday":
            row = [rng.randint(5000, 10000) for _ in range(3)]
            row[poor] = 10000 if i == n - 1 else 0
        elif A[1] == "stay":
            row = [rng.randint(0, 10000) for _ in range(3)]
        else:
            row = [rng.randint(100, 120) for _ in range(3)]
            row[i % 3] = 300
        rows.append(row)
    print(n, walk)
    for row in rows:
        print(*row)
    sys.exit()


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, walk, hi = A[1], A[2], A[3]
print(n, walk)
for _ in range(n):
    print(*arr(3, 0, hi))
