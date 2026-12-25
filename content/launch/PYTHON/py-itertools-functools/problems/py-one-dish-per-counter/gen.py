import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

k, kind = A[1], A[2]
hi = 1000 if kind in ("big", "rich") else 6
sizes = [9 if kind in ("big", "rich", "full") else rng.randint(1, 4) for _ in range(k)]
counters = [[rng.randint(1, hi) for _ in range(d)] for d in sizes]
if kind == "equal":
    counters = [[3] * d for d in sizes]
if kind == "rich":
    money = 5000
elif kind == "poor":
    money = sum(min(c) for c in counters) - 1
elif kind == "tight":
    money = sum(min(c) for c in counters)
else:
    money = min(5000, sum(rng.choice(c) for c in counters))
print(k, max(0, money))
for c in counters:
    print(len(c), *c)
