import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
top = 10**9
if kind == "small":
    a = [rng.randint(0, 12) for _ in range(n)]
elif kind == "flat":
    v = rng.randint(0, top)
    a = [v] * n
    for _ in range(max(1, n // 200)):
        a[rng.randrange(n)] = rng.randint(0, top)
else:
    d = rng.randint(2, 6) if n <= 50 else rng.randint(1000, 100000)
    base = rng.randint(0, d - 1)
    room = 6 if n <= 50 else (top - base) // d
    if kind == "uneven":
        a = [base + d * rng.choice([0, 2, 5, 7, 12]) for _ in range(n)]
    else:
        a = [base + d * rng.randint(0, room) for _ in range(n)]
    if kind == "spoiled":
        a[rng.randrange(n)] += 1
print(n, q)
print(*a)
for _ in range(q):
    if kind == "wide" or (kind == "uneven" and n > 50):
        l = rng.randint(1, max(1, n // 20))
        r = rng.randint(n - n // 20, n)
    else:
        l = rng.randint(1, n)
        r = rng.randint(1, n)
    print(min(l, r), max(l, r))
