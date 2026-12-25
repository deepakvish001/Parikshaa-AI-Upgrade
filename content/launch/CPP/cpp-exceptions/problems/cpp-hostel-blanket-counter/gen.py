import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

stock, q, kind = A[1], A[2], A[3]
print(stock, q)
left = stock
for _ in range(q):
    t = 2 if kind == "check" else 1 if kind == "serve" else rng.randint(1, 2)
    if kind == "edge":
        ask = rng.choice([0, 1, -1, left, left + 1, max(left - 1, 0), stock])
    elif kind == "huge":
        ask = rng.choice([10**9, -10**9, 0, rng.randint(1, 10**6)])
    else:
        ask = rng.randint(-2, max(3, stock // 2 + 3))
    ask = max(-10**9, min(10**9, ask))
    print(t, ask)
    if t == 1 and 0 < ask <= left:
        left -= ask
