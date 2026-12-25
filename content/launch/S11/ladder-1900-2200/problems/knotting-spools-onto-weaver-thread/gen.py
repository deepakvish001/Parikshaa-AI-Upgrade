import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
x_hi = 10**9
if kind == "small":
    s = [rng.randint(1, 12) for _ in range(n)]
    x_hi = 6
elif kind == "double":
    base = [2 ** k for k in range(30)]
    s = [base[i % 30] for i in range(n)]
    x_hi = 2
elif kind == "huge":
    s = [rng.randint(10**9 - 100, 10**9) for _ in range(n)]
elif kind == "ones":
    s = [1] * n
    x_hi = 3
elif kind == "grow":
    s = []
    total = 1
    for i in range(n):
        v = max(1, total - rng.randint(0, 1) + rng.choice([0, 0, 0, 2]))
        if v > 10**9:
            total, v = 1, 1
        s.append(v)
        total += v
    rng.shuffle(s)
    x_hi = 3
elif kind == "walls":
    s = [rng.choice([1, 2, 10**6, 10**9]) for _ in range(n)]
    x_hi = 4
else:
    s = [rng.randint(1, 10**9) for _ in range(n)]
print(n, q)
print(*s)
for i in range(q):
    if n > 1000:
        l = rng.randint(1, n // 4)
        r = rng.randint(3 * n // 4, n)
    else:
        l = rng.randint(1, n)
        r = rng.randint(l, n)
    x = rng.randint(1, x_hi)
    if kind == "huge":
        x = rng.randint(10**9 - 100, 10**9)
    print(l, r, x)
