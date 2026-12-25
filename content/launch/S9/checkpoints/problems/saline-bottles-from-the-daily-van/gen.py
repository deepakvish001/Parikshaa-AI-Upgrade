import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, v, top, kind = A[1], A[2], A[3], A[4]
rows = []
for i in range(n):
    if kind == "random":
        rows.append((rng.randint(0, v), rng.randint(0, min(10**4, 2 * v)), rng.randint(1, top)))
    elif kind == "tight":
        rows.append((rng.randint(0, v), rng.randint(0, v), rng.randint(1, top)))
    elif kind == "rich":
        rows.append((rng.randint(0, v // 2), v, rng.randint(1, top)))
    elif kind == "falling":
        rows.append((v // 2, v, max(1, top - i * max(1, top // n))))
    elif kind == "stockpile":
        # many vans first, then all the need at the end
        rows.append((0 if i < n - n // 3 else v, v // 2 if i < n - n // 3 else 0, rng.randint(1, top)))
    elif kind == "dear":
        rows.append((v, v, top - rng.randint(0, 3)))
    elif kind == "fail":
        rows.append((v if i == n - 1 else max(0, v - 1), v - 1 if i == n - 1 else max(0, v - 1), rng.randint(1, top)))
    elif kind == "one_each":
        # tiny stock in every van, need only in the second half
        rows.append((0, v, rng.randint(1, top)) if i < n // 2 else (v, 0, 1))
print(n)
for row in rows:
    print(*row)
