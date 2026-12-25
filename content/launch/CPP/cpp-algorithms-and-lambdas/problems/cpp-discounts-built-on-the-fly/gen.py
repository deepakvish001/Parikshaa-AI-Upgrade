import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
parts = []
rate_w = 3 if kind == "rates" else 1
def price():
    return rng.choice([0, 1, 99, 101, 199, 10**9, rng.randint(0, 1000), rng.randint(0, 10**9)])
def pick():
    if rng.random() < 0.5:
        return rng.randint(max(1, len(parts) - 4), len(parts))
    return rng.randint(1, len(parts))
for t in range(q):
    if kind == "many":
        if t < q // 2 or not parts:
            print("flat", rng.randint(0, 9))
            parts.append(1)
        else:
            print("bill", rng.randint(1, len(parts)), rng.randint(0, 999999))
        continue
    ops = ["flat", "frozen", "live", "chain", "first", "copy", "rate", "bill"]
    w = [2, 1, 1, 2, 2, 1, rate_w, 7]
    if kind == "uses":
        w = [2, 0.5, 0.5, 1, 4, 3, 0.5, 9]
    if kind == "rates":
        w = [1, 2, 3, 2, 1, 1, 4, 7]
    op = rng.choices(ops, w)[0]
    if not parts and op in ("chain", "first", "copy", "bill"):
        op = "flat"
    if op == "chain":
        i, j = pick(), pick()
        if parts[i - 1] + parts[j - 1] > 20:
            op = "bill"
        else:
            parts.append(parts[i - 1] + parts[j - 1])
            print("chain", i, j)
            continue
    if op == "first":
        i = pick()
        if parts[i - 1] < 20:
            parts.append(parts[i - 1] + 1)
            print("first", rng.choice([1, 1, 2, 3, 10**9]), i)
            continue
        op = "bill"
    if op == "copy":
        i = pick()
        parts.append(parts[i - 1])
        print("copy", i)
    elif op == "flat":
        parts.append(1)
        print("flat", rng.choice([0, 1, rng.randint(0, 100), rng.randint(0, 10**9)]))
    elif op in ("frozen", "live"):
        parts.append(1)
        print(op)
    elif op == "rate":
        print("rate", rng.choice([0, 100, 50, 33, rng.randint(0, 100)]))
    else:
        print("bill", pick(), price())
