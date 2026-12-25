import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
n = 0
for t in range(q):
    r = rng.random()
    if kind == "manyshelves" and t < q // 2:
        print("new"); n += 1; continue
    if kind == "onelong":
        if t == 0:
            print("new"); n += 1
        elif t < q - 5:
            print("put 1", rng.choice([0, 1000000]))
        else:
            print("show 1")
        continue
    if n == 0 and r < 0.8:
        print("new"); n += 1; continue
    i = rng.randint(1, min(3000, n + 1)) if r > 0.95 or n == 0 else rng.randint(1, n)
    c = rng.choice(["new", "put", "put", "put", "put", "take", "remove", "swap", "show"])
    if kind == "churn":
        c = rng.choice(["new", "put", "remove", "swap", "take", "remove"])
    if kind == "empty":
        c = rng.choice(["new", "remove", "take", "show", "remove", "swap"])
    if kind == "few" and c == "new" and n >= 3:
        c = "put"
    if c == "new":
        print("new"); n += 1
    elif c == "put":
        print("put", i, rng.randint(0, 9 if kind != "big" else 1000000))
    elif c == "swap":
        print("swap", i, rng.randint(1, max(1, n)))
    else:
        print(c, i)
        if c == "remove" and i <= n:
            n -= 1
