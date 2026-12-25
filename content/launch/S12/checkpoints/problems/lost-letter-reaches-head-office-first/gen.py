import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
if kind == "half":
    p = [50] * n
elif kind == "two":
    p = [rng.choice([1, 99]) for _ in range(n)]
elif kind == "low":
    p = [rng.randint(1, 5) for _ in range(n)]
elif kind == "high":
    p = [rng.randint(95, 99) for _ in range(n)]
else:
    p = [rng.randint(1, 99) for _ in range(n)]
print(n, q)
print(*p)
for i in range(q):
    if i < q - 1 and rng.random() < (0.6 if kind == "updates" else 0.25):
        where = rng.randint(1, n)
        if kind == "half":
            print(1, where, rng.choice([50, 50, 20]))
        else:
            print(1, where, rng.randint(1, 99))
        continue
    if kind in ("long", "half", "two", "low", "high") and rng.random() < 0.7:
        l = rng.randint(1, max(1, n // 100))
        r = n - rng.randint(0, max(0, n // 100))
        if r - l < 2:
            l, r = 1, n
    else:
        l, r = sorted(rng.sample(range(1, n + 1), 2))
        while r - l < 2:
            l, r = sorted(rng.sample(range(1, n + 1), 2))
    s = rng.choice([l + 1, r - 1, rng.randint(l + 1, r - 1)])
    print(2, l, s, r)
