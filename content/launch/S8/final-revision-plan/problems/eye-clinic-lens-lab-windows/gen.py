import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])
# Args: id n m days span [mode]. s in 1..days, e = s + 0..span.
# Modes: urgent, oneday, holes, crowd (see below).

n, m, days, span = A[1], A[2], A[3], A[4]
mode = A[5] if len(A) > 5 else ""
print(n, m)
orders = []
if mode == "":
    for _ in range(n):
        s = rng.randint(1, days)
        orders.append((s, s + rng.randint(0, span)))
elif mode == "urgent":
    # early glass with a far last day, mixed with orders that must be made at once
    for t in range(1, n // 2 + 1):
        orders.append((t, n + rng.randint(1, span)))
        orders.append((t + 1, t + 1))
    orders += [(1, 1)] * (n % 2)
elif mode == "oneday":
    for _ in range(n):
        s = rng.randint(1, days)
        orders.append((s, s))
elif mode == "holes":
    # half the orders have early glass and a late last day, so earlier days must stay usable
    for i in range(n // 2):
        orders.append((1, days + i))
    for i in range(n - n // 2):
        s = rng.randint(days // 2, days)
        orders.append((s, s + rng.randint(0, span)))
elif mode == "crowd":
    # everything waits from day 1
    orders = [(1, rng.randint(1, span)) for _ in range(n)]
if mode:
    rng.shuffle(orders)
for s, e in orders:
    print(s, e)
