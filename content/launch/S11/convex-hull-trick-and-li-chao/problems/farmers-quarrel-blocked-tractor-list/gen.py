import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
small = kind in ("small", "allban", "samerate", "bigban")
rows = []
for i in range(n):
    fee = rng.randint(0, 60 if small else 10**9)
    rate = rng.randint(0, 9 if small else 10**6)
    if kind == "samerate":
        rate = rng.choice([2, 3])
    if kind in ("hull", "topban"):
        rate = rng.randint(0, 10**6)
        fee = (10**6 - rate) * (10**6 - rate) // 1000 + rng.randint(0, 2)
        fee = min(fee, 10**9)
    if kind == "over":
        rate = rng.randint(10**6 - 1000, 10**6)
        fee = rng.randint(10**9 - 1000, 10**9)
    rows.append((fee, rate))
print(n, q)
for row in rows:
    print(*row)
left = 40000 if not small else 10**9
order = sorted(range(1, n + 1), key=lambda i: rows[i - 1][0] + rows[i - 1][1] * 500000)
for j in range(q):
    h = rng.randint(1, 12 if small else 10**6)
    most = min(n, left // max(1, q - j))
    if small:
        c = rng.randint(0, n)
        if kind == "allban" and rng.random() < 0.5:
            c = n
        if kind == "bigban":
            c = max(0, n - rng.randint(0, 2))
    else:
        c = min(rng.randint(0, 2 * (40000 // q)), n, left)
        if j == 0 and kind == "onebig":
            c = min(n, 30000)
    c = min(c, n)
    if kind == "topban":
        h = rng.randint(400000, 600000)
        ban = order[:c]
    else:
        ban = rng.sample(range(1, n + 1), c)
    rng.shuffle(ban)
    left -= c
    print(h, c, *ban)
