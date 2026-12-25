import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

k, q, kind = A[1], A[2], A[3]


def num(low, high):
    if kind == "edges":
        return rng.choice([low - 1, low, low + 1, high - 1, high, high + 1, 0])
    if kind == "good":
        return rng.randint(low, high)
    if kind == "bad":
        return rng.choice([rng.randint(-100000, low - 1), rng.randint(high + 1, 100000), low, high])
    return rng.randint(-3, high + 20)


print(k, q)
for n in range(q):
    i = rng.randint(1, k)
    if n < min(k, q // 3):
        i = n + 1
        print("new", i, rng.randint(1, 10000), rng.randint(0, 500))
        continue
    op = rng.choice(["new", "price", "stock", "sell", "value", "show", "show"])
    if op == "new":
        print(op, i, num(1, 10000), num(0, 500))
    elif op == "price":
        print(op, i, num(1, 10000))
    elif op == "stock":
        print(op, i, num(0, 500))
    elif op == "sell":
        print(op, i, rng.choice([0, 1, rng.randint(0, 20), rng.randint(0, 500)]))
    elif op == "value":
        print(op, i, num(0, 1000))
    else:
        print(op, i)
