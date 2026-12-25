import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
ids = max(3, q // 3)
users, prios, deltas = 4, 5, 3
if kind == "ties":
    prios, deltas = 2, 1
elif kind == "reuse":
    ids, users = 3, 3
elif kind == "boost":
    ids, prios = 5, 4
elif kind == "leave":
    users = 2
elif kind == "large":
    ids, users, prios, deltas = q, 200, 10**9, 10**9
elif kind == "one":
    users = 1
elif kind == "churn":
    ids, users, prios, deltas = 500, 50, 10, 5
big = 10**9 - 10**6 if kind == "large" else 0
for i in range(q):
    x = rng.randrange(100)
    token = rng.randint(1, ids)
    if kind == "large":
        token = big + token % 10**6 + 1
    if kind == "full":
        if i < q * 6 // 10:
            print("ADD", i + 1, rng.randint(1, 1000), rng.randint(1, 10**9))
        else:
            print("SERVE")
        continue
    if kind == "empty":
        x = 60 + x % 40
    if x < 40:
        print("ADD", token, rng.randint(1, users), rng.randint(1, prios))
    elif x < 48:
        print("CANCEL", token)
    elif x < 68:
        print("BOOST", token, rng.randint(-deltas, deltas))
    elif x < 92 or kind == "full":
        print("SERVE")
    else:
        print("LEAVE", rng.randint(1, users))
