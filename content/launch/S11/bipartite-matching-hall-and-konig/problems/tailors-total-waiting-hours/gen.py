import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
n, m = A[2], A[3]
rows = []
if kind == "chain":
    rows = [[i, i + 1] if i < m else [m] for i in range(1, n + 1)]
    rows[-1] = [1]
elif kind == "backchain":
    rows = [[n - i, n - i + 1] if 1 <= n - i else [1] for i in range(1, n + 1)]
    rows = [[min(m, x) for x in set(r)] for r in rows]
    rows[-1] = [min(m, n)]
elif kind == "funnel":
    for i in range(n):
        if i < n // 2:
            rows.append([1, rng.randint(2, max(2, min(m, 6)))] if m > 1 else [1])
        else:
            rows.append([1])
elif kind == "nested":
    for i in range(n):
        w = rng.choice([1, 2, 3, 5])
        rows.append(list(range(1, min(w, m) + 1)))
elif kind == "groups":
    for i in range(n):
        s = rng.randrange(max(1, m // 4)) * 4
        rows.append([min(m, s + x) for x in rng.sample([1, 2, 3, 4], rng.randint(1, 3))])
else:
    cap = A[4] if len(A) > 4 else 3
    for i in range(n):
        rows.append(rng.sample(range(1, m + 1), rng.randint(1, min(cap, m))))
left = 5000
print(n, m)
for i, r in enumerate(rows):
    r = sorted(set(r))
    r = r[: max(1, left - (n - i - 1))]
    left -= len(r)
    rng.shuffle(r)
    print(len(r), *r)
