import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


_, r, q, kind = A
lengths = []
for i in range(r):
    if kind == "full":
        lengths.append(10)
    elif kind == "empty":
        lengths.append(rng.choice([0, 0, 1, 2]))
    elif kind == "equal":
        lengths.append(3)
    else:
        lengths.append(rng.randint(0, 10 if kind == "mix" else 4))
print(r)
for n in lengths:
    print(n, *arr(n, 1, 9) if kind != "zeros" else [0] * n)
total = sum(lengths)
ends = [sum(lengths[:i + 1]) for i in range(r)]
print(q)
for _ in range(q):
    pick = rng.random()
    if pick < 0.3 and total:
        k = max(1, rng.choice(ends))
        if rng.random() < 0.4:
            k += 1
    else:
        k = rng.randint(1, total + 3)
    k = min(k, 2000)
    kind_of = rng.random()
    if kind_of < 0.4:
        print(1, k)
    elif kind_of < 0.65:
        print(2, k, rng.randint(0, 9))
    else:
        print(3, rng.randint(1, 10 if kind != "equal" else 4))
