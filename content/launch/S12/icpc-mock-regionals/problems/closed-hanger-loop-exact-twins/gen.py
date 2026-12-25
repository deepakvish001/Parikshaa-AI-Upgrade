import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind, mode = A[1], A[2], A[3], A[4]
m = max(1, min(m, n))
c = [1] * m
if kind == "even":
    for i in range(n - m):
        c[i % m] += 1
elif kind == "big":
    c[rng.randrange(m)] += n - m
elif kind == "half":
    j = rng.randrange(m)
    c[j] += max(0, min(n - m, n // 2 - 1 + rng.randint(0, 2)))
    for _ in range(n - sum(c)):
        c[rng.randrange(m)] += 1
else:
    for _ in range(n - m):
        c[rng.randrange(m)] += 1
sizes = sorted(c)
total = [0]
for x in sizes:
    total.append(total[-1] + x)
good = []
at = 0
h = 0
for d in range(max(2, m), n + 1):
    h = d // 2
    while at < m and sizes[at] <= h:
        at += 1
    if total[at] + (m - at) * h >= d:
        good.append(n - d)
if m == 1:
    good.append(n)
if mode == "good" and good:
    k = rng.choice(good)
elif mode == "most" and good:
    k = max(good)
elif mode == "least" and good:
    k = min(good)
elif mode == "over" and good:
    k = min(n, max(good) + 1)
elif mode == "under" and good:
    k = max(0, min(good) - 1)
elif mode == "zero":
    k = 0
elif mode == "all":
    k = n
else:
    k = rng.randint(0, n)
print(m, k)
print(*c)
