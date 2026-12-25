import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, s, kind = A[1], A[2], A[3], A[4]


def split(total, parts):
    cuts = sorted(rng.randint(0, total) for _ in range(parts - 1))
    return [b - a for a, b in zip([0] + cuts, cuts + [total])]


rows = []
if kind == "random":
    rows = [split(s, k) for _ in range(n)]
elif kind == "onehot":
    for _ in range(n):
        row = [0] * k
        row[rng.randrange(k)] = s
        rows.append(row)
elif kind == "cycle":
    for i in range(n):
        row = [0] * k
        row[i % k] = s
        rows.append(row)
elif kind == "pairs":
    for i in range(n):
        row = [0] * k
        row[i % k] += s // 2
        row[(i + 1) % k] += s - s // 2
        rows.append(row)
elif kind == "same":
    base = split(s, k)
    rows = [base] * n
elif kind == "clusters":
    bases = [split(s, k) for _ in range(3)]
    rows = [rng.choice(bases) for _ in range(n)]
elif kind == "half":
    for i in range(n):
        row = [0] * k
        row[0] = s // 2
        row[1 + rng.randrange(k - 1)] += s - s // 2
        rows.append(row)
else:
    for _ in range(n):
        row = [0] * k
        rest = split(s - s // 2, k)
        row = rest
        row[rng.randrange(min(3, k))] += s // 2
        rows.append(row)
print(n, k, s)
for row in rows:
    print(*row)
