import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

r, total, kind = A[1], A[2], A[3]
cap = {"tight": 1, "open": 10 ** 12, "wide": 10 ** 12}.get(kind, rng.randint(1, 40))
print(r, cap)
left = total
for i in range(r):
    k = left if i == r - 1 else min(left, rng.randint(0, max(1, 2 * total // r)))
    left -= k
    sort = rng.choice("ILMD")
    top = 10 ** 9 if sort in "ID" else 10 ** 12
    vals = []
    for _ in range(k):
        if kind == "wide":
            vals.append(rng.choice([top, top - 1, rng.randint(top // 2, top)]))
        elif kind == "neg":
            vals.append(-rng.randint(1, 30))
        elif kind == "ties":
            vals.append(rng.choice([0, 0, 1]))
        else:
            vals.append(rng.randint(-30, 60))
    print(sort, k, *vals)
