import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

size, kind = A[1], A[2]
if size <= 100:
    a, b = rng.randint(1, 6), rng.randint(1, 6)
    p, q = rng.randint(1, size), rng.randint(1, size)
    if kind == "a_short":
        p = rng.randint(1, max(1, size // 5))
        q = size + 5
    elif kind == "b_short":
        q = rng.randint(1, max(1, size // 5))
        p = size + 5
    elif kind == "exact":
        r = rng.randint(1, 5)
        p, q = a * r, b * r
else:
    big = 10**12
    a, b = rng.randint(1, 10**6), rng.randint(1, 10**6)
    p, q = rng.randint(big // 2, big), rng.randint(big // 2, big)
    if kind == "a_short":
        p = rng.randint(1, 10**7)
    elif kind == "b_short":
        q = rng.randint(1, 10**7)
    elif kind == "exact":
        r = rng.randint(1, 10**6)
        p, q = a * r, b * r
    elif kind == "small_turns":
        a, b = rng.randint(1, 3), rng.randint(1, 3)
    elif kind == "biggest":
        p = q = big
        a = b = 10**6
n = 20000 if size > 100 else rng.randint(3, 30)
total = p + q
marks = [1, total, min(p, total), min(q, total), min(total, p + 1), min(total, q + 1)]
r = max(p // a, 1)
for x in (r * (a + b), r * (a + b) + 1, (q // b) * (a + b), (q // b) * (a + b) + 1, a, a + 1, a + b, a + b + 1):
    if 1 <= x <= total:
        marks.append(x)
ks = (marks + [rng.randint(1, total) for _ in range(n)])[:max(n, len(marks))]
rng.shuffle(ks)
ks = ks[:20000]
print(p, q, a, b, len(ks))
print(*ks)
