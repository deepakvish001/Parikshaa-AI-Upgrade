import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
names = []
used = set()
while len(names) < n:
    s = "".join(rng.choice("abcdefghij") for _ in range(rng.randint(1, 6)))
    if s not in used:
        used.add(s)
        names.append(s)
rise = 0 if kind == "zero" else rng.randint(0, 20)
cap = {"all": 100000, "none": 0}.get(kind, rng.randint(10, 60))
price = [rng.randint(1, 50) for _ in range(n)]
if kind == "edge" and n:
    cap = price[0] + rise
print(n, rise, cap)
for s, v in zip(names, price):
    print(s, v)
