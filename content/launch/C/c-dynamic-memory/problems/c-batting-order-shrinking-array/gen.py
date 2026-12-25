import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
n = 0
mid = 0
for i in range(q):
    if kind == "push":
        print(4, rng.randint(1, 999))
        continue
    if kind == "wave":
        up = (i // max(1, q // 6)) % 2 == 0
        k = 4 if up else 2
    elif kind == "drain":
        k = 4 if i < q // 2 else 2
    elif kind == "flip":
        k = 4 if i < 9 else (4 if i % 2 else 2)
    else:
        k = rng.choice([1, 1, 2, 2, 3, 4])
    if k == 4:
        print(4, rng.randint(1, 999))
        n += 1
        continue
    if q > 2000 or kind != "mix":
        pos = max(0, n - 1)
    else:
        pos = rng.randint(0, n + 1)
    if k == 1:
        if q > 2000:
            pos = n
        print(1, pos, rng.randint(1, 999))
        if pos <= n:
            n += 1
    else:
        print(k, pos)
        if k == 2 and pos < n:
            n -= 1
