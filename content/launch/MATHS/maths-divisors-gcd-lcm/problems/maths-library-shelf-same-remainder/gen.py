import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
n, q = A[2], A[3]
if kind == "rand":
    a = [rng.randint(1, 30) for _ in range(n)]
elif kind == "step":
    g = rng.randint(2, 12)
    base = rng.randint(1, g)
    a = [base + g * rng.randint(0, 8) for _ in range(n)]
    for _ in range(max(1, n // 5)):
        a[rng.randrange(n)] = rng.randint(1, 100)
elif kind == "few":
    x, y = rng.randint(1, 50), rng.randint(1, 50)
    a = [x if rng.random() < 0.7 else y for _ in range(n)]
elif kind == "big":
    g = rng.choice([720720, 999983, 1 << 15])
    base = rng.randint(1, g)
    a = [base + g * rng.randint(0, 10**9 // g - 1) for _ in range(n)]
    for _ in range(3):
        a[rng.randrange(n)] = rng.randint(1, 10**9)
elif kind == "flat":
    a = [1000] * n
    for _ in range(3):
        a[rng.randrange(n)] = 1000 + 2**rng.randint(1, 20)
elif kind == "down":
    a = sorted((rng.randint(1, 10**9) // 1000 * 1000 + 1 for _ in range(n)), reverse=True)
else:
    a = [rng.randint(1, 10**9) for _ in range(n)]
print(n, q)
print(*a)
for _ in range(q):
    if n > 100 and A[1] != "all":
        l = rng.randint(1, max(1, n // 20))
        r = rng.randint(n - n // 20, n)
    else:
        l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
    print(l, r)
