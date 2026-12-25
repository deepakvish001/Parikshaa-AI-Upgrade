import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
rate = {"none": 0, "rare": 2, "mix": 25, "many": 60, "all": 100, "late": 0, "chain": 0}.get(kind, 25)
top = 3 if kind == "dup" else 1000000000
row = [0 if rng.randint(1, 100) <= rate else rng.randint(1, top) for _ in range(n)]
if kind == "late":
    row = [rng.randint(1, top) if i < n * 9 // 10 else 0 for i in range(n)]
if kind == "chain":
    row = [rng.randint(1, top) if i < n * 2 // 3 else 0 for i in range(n)]
work = row[:]
asks = []
for i in range(q):
    size = len(work)
    if size == 0:
        work = None
        break
    if kind in ("late", "chain", "rare", "none", "whole"):
        l, r = 1, size
    else:
        l = rng.randint(1, size)
        r = rng.randint(l, size)
        if i % 2 == 0:
            l, r = rng.randint(1, max(1, size // 8)), rng.randint(max(1, size * 7 // 8), size)
            r = max(l, r)
    asks.append((l, r))
    stay = []
    part = work[l - 1:r]
    j = 0
    while j < len(part):
        if part[j]:
            stay.append(part[j])
            j += 1
            continue
        if stay:
            stay.pop()
        j += 1
        if j < len(part) and part[j]:
            j += 1
    work[l - 1:r] = stay
print(n, len(asks))
print(*row)
for l, r in asks:
    print(l, r)
