import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
spans = []
if kind == "full":
    spans = [(1, n)] * (m // 2) + [(rng.randint(1, n), n) for _ in range(m - m // 2)]
elif kind == "points":
    for _ in range(m):
        a = rng.randint(1, n)
        spans.append((a, a))
elif kind == "pairs":
    for _ in range(m):
        a = rng.randint(1, n)
        spans.append((a, min(n, a + 1)))
elif kind == "twice":
    for _ in range((m + 1) // 2):
        a, b = sorted((rng.randint(1, n), rng.randint(1, n)))
        spans += [(a, b), (a, b)]
    spans = spans[:m]
elif kind == "nested":
    for i in range(m):
        d = i % ((n + 1) // 2)
        spans.append((1 + d, n - d))
elif kind == "chain":
    for i in range(m):
        a = i % n + 1
        spans.append((a, min(n, a + 2)))
elif kind == "few":
    base = []
    for _ in range(3):
        a, b = sorted((rng.randint(1, n), rng.randint(1, n)))
        base.append((a, b))
    spans = [base[rng.randrange(3)] for _ in range(m)]
elif kind == "late":
    for _ in range(m):
        spans.append((rng.randint(max(1, n - 5), n), n))
else:
    for _ in range(m):
        a, b = sorted((rng.randint(1, n), rng.randint(1, n)))
        spans.append((a, b))
print(n, len(spans))
for a, b in spans:
    print(a, b)
