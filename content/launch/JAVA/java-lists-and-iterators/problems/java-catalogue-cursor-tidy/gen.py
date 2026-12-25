import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, cap, kind = A[1], A[2], A[3]
left = 100000 - n
row = []
for i in range(n):
    r = rng.randint(1, 100)
    if kind == "zeros":
        x = 0 if r <= 90 else -1
    elif kind == "ditto":
        x = -1 if r <= 80 else rng.randint(0, cap)
    elif kind == "plain":
        x = rng.randint(1, cap)
    elif kind == "big":
        x = rng.randint(1, cap)
    else:
        x = 0 if r <= 20 else -1 if r <= 40 else rng.randint(1, cap)
    if r <= 30 and left > 0 and kind in ("mix", "big"):
        more = min(left, rng.randint(1, 5 if kind == "mix" else 500))
        x = min(10**9, cap * more + rng.randint(1, cap))
        left -= (x - 1) // cap
    row.append(x)
if kind == "one":
    row = [0] * n
    row[n // 2] = min(10**9, cap * (100000 - n))
if kind == "half":
    row = [1 if i % 2 == 0 else 0 for i in range(n)]
# a ditto repeats one card only, so it can never add more than the card it copies
made = 0
last = 0
out = []
for x in row:
    y = last if x == -1 else x
    cost = 0 if y == 0 else (y - 1) // cap + 1
    if made + cost > 100000 - 0:
        x, cost = 0, 0
    if cost:
        last = y - (cost - 1) * cap
    made += cost
    out.append(x)
print(n, cap)
print(*out)
