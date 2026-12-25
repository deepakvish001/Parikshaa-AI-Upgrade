import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
if kind == "tight":
    values = [20, 50] if rng.random() < 0.5 else [30, 40, 100]
elif kind == "one":
    values = [rng.randint(1, 12)]
elif kind == "ones":
    values = [1, 2, 5]
elif kind == "greedy":
    values = [3, 4, 10, 11]
elif kind == "huge":
    values = [1, 2, 3, 5, 7, 9]
elif kind == "bignotes":
    values = [99991, 99999, 100000]
else:
    values = sorted(rng.sample(range(1, 30 if kind != "wide" else 100001), rng.randint(2, 6)))
m = len(values)
huge = kind in ("huge", "bignotes", "wide")
print(m, q)
print(*values)
stock = [0] * m
outs = 0
for i in range(q):
    put = i == 0 or rng.random() < (0.5 if kind == "huge" else 0.3)
    if i == q - 1 and (outs == 0 or put):
        put = False
    if put:
        if kind == "huge":
            counts = [rng.choice([10**9, 10**9, 999999999]) for _ in range(m)]
        elif huge:
            counts = [rng.randint(0, 10**5) for _ in range(m)]
        else:
            counts = [rng.choice([0, 0, 1, 2, 3, 5]) for _ in range(m)]
        stock = [s + c for s, c in zip(stock, counts)]
        print("in", *counts)
        continue
    total = sum(s * v for s, v in zip(stock, values))
    some = sum(rng.randint(0, min(s, 4)) * v for s, v in zip(stock, values))
    r = rng.random()
    if kind == "huge":
        amount = rng.randint(total // 8, total // 4 + 1) if total else 1
    elif r < 0.45:
        amount = some
    elif r < 0.55:
        amount = total
    elif r < 0.65:
        amount = total + 1
    else:
        amount = rng.randint(1, max(2, total // rng.choice([1, 2, 5])))
    amount = min(10**14, max(1, amount))
    outs += 1
    print("out", amount)
    rest, paid = amount, [0] * m
    for j in reversed(range(m)):
        paid[j] = min(stock[j], rest // values[j])
        rest -= paid[j] * values[j]
    if rest == 0:
        stock = [s - p for s, p in zip(stock, paid)]
