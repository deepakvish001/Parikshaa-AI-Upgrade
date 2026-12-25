import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
rows = []
if kind == "twins":
    pool = [(rng.randint(0, 6), rng.randint(0, 4)) for _ in range(max(2, n // 4))]
    rows = [rng.choice(pool) for _ in range(n)]
elif kind == "meet":
    t = rng.randint(1, 50)
    for _ in range(n):
        b = rng.randint(0, 40 if n < 100 else 10000)
        rows.append((1000000 - b * t, b))
elif kind == "small":
    rows = [(rng.randint(0, 8), rng.randint(0, 5)) for _ in range(n)]
elif kind == "parallel":
    b = rng.randint(0, 100)
    rows = [(rng.randint(0, 1000000), b) for _ in range(n)]
elif kind == "close":
    for i in range(n):
        b = 10000 - rng.randint(0, 30)
        rows.append((rng.randint(0, 40), b if i % 2 else rng.randint(0, 30)))
elif kind == "chase":
    order = list(range(n))
    rows = [(1000000 - 30 * i - rng.randint(0, 9), min(10000, i // 3)) for i in order]
    rng.shuffle(rows)
else:
    rows = [(rng.randint(0, 1000000), rng.randint(0, 10000)) for _ in range(n)]
times = 0
if n <= 2000:
    for i in range(n):
        for j in range(i):
            if (rows[i][0] - rows[j][0]) * (rows[j][1] - rows[i][1]) > 0:
                times += 1
    most = n * (n - 1) // 2
    pick = rng.randrange(10)
    if times == 0 or pick == 0:
        k = min(most, times + 1)
    elif pick == 1:
        k = times
    elif pick == 2:
        k = 1
    else:
        k = rng.randint(1, times)
    k = max(1, k)
else:
    most = n * (n - 1) // 2
    if kind == "meet":
        k = most // 3
    elif kind == "chase":
        k = most - n * 3
    elif kind == "parallel":
        k = 1
    else:
        k = [1, most // 7, most // 5, most // 6][A[0] % 4]
print(n, k)
for a, b in rows:
    print(a, b)
