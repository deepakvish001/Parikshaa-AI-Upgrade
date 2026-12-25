import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
if kind == "random":
    a = [rng.randint(1, 9) for _ in range(n)]
elif kind == "same":
    a = [rng.choice([1, 10**6])] * n
elif kind == "up":
    a = sorted(rng.randint(1, 10**6) for _ in range(n))
elif kind == "down":
    a = sorted((rng.randint(1, 10**6) for _ in range(n)), reverse=True)
elif kind == "spikes":
    a = [1] * n
    for _ in range(max(1, n // 7)):
        a[rng.randrange(n)] = rng.randint(50, 100)
elif kind == "big":
    a = [10**6 - rng.randint(0, 5) for _ in range(n)]
elif kind == "ones":
    a = [1] * n
else:
    a = [rng.randint(1, 10**6) for _ in range(n)]
print(n, q)
print(*a)
highest = max(a)
for t in range(q):
    s = rng.randint(1, n)
    if kind == "ones":
        s = rng.randint(1, 20) if n > 20 else 1
    how = rng.randrange(4)
    c = rng.randint(1, n - s + 1)
    fit = c * max(a[s - 1:s - 1 + c]) if n <= 100 else c * highest
    if kind in ("ones", "big"):
        fit = rng.randint((n - s) // 2, n) * highest
    if how == 0:
        x = fit
    elif how == 1:
        x = max(1, fit - 1)
    elif how == 2:
        x = rng.randint(1, max(2, fit * 2))
    else:
        x = 10**11 if rng.random() < 0.3 else fit + 1
    print(s, min(10**11, max(1, x)))
