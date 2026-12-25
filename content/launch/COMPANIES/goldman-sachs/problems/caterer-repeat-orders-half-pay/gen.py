import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
rows = []
if kind in ("small", "tight", "rich", "zero"):
    money = 0 if kind == "zero" else rng.randint(0, 6)
    for i in range(n):
        need = 0 if i == 0 and kind == "zero" else rng.randint(0, 14)
        rows.append((need, rng.randint(1, 9)))
    target = rng.randint(money, money + (60 if kind == "rich" else 25))
    if kind == "tight":
        have = money
        for need, pay in sorted(rows):
            if need <= have:
                p = pay
                while p:
                    have += p
                    p //= 2
        target = have + rng.randint(-1, 1)
        target = max(0, target)
elif kind == "large":
    money = rng.randint(0, 1000)
    for i in range(n):
        rows.append((rng.randint(0, 10**9), rng.randint(1, 10**6)))
    rows[0] = (0, 1000)
    target = rng.randint(10**8, 10**10)
elif kind == "all":
    money = 10**9
    for i in range(n):
        rows.append((rng.randint(0, 10**9), rng.randint(9 * 10**8, 10**9)))
    target = sum(2 * p for _, p in rows) - 40 * n
elif kind == "never":
    money = 10**9
    for i in range(n):
        rows.append((0, rng.randint(9 * 10**8, 10**9)))
    target = 10**14
elif kind == "chain":
    money = 1
    have = 1
    for i in range(n):
        need = have
        pay = min(10**9, have)
        rows.append((need, pay))
        have += pay
    target = have
    rng.shuffle(rows)
else:
    money = 1
    rows = [(10**14, 10**9) for i in range(n - 1)] + [(0, 10**9)]
    target = 10**14
    rng.shuffle(rows)
print(n, money, target)
for need, pay in rows:
    print(need, pay)
