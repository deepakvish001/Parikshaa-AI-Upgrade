import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

from datetime import datetime, timedelta
q, kind = A[1], A[2]
print(q)
def f(t):
    return t.strftime("%d/%m/%Y %H:%M")
for _ in range(q):
    a = datetime(rng.randint(2000, 2099), rng.randint(1, 12), rng.randint(1, 28), rng.randint(0, 23), rng.randint(0, 59))
    k = kind if kind != "mix" else rng.choice(["short", "week", "long", "back", "bad", "same", "midnight"])
    if k == "short":
        b = a + timedelta(minutes=rng.randint(0, 2000))
    elif k == "week":
        b = a + timedelta(minutes=rng.randint(0, 30000))
    elif k == "long":
        b = a + timedelta(days=rng.randint(100, 3000), minutes=rng.randint(0, 1439))
        if b.year > 2099:
            b = datetime(2099, 12, 31, 23, 59)
    elif k == "back":
        b = a - timedelta(minutes=rng.randint(1, 3000))
        if b.year < 2000:
            b = a
    elif k == "same":
        b = a
    elif k == "midnight":
        a = a.replace(hour=23, minute=rng.randint(30, 59))
        b = a + timedelta(minutes=rng.randint(31, 3000))
        if b.year > 2099:
            b = a
    else:
        b = a + timedelta(days=3)
    right = f(b) if b.year <= 2099 else f(a)
    left = f(a)
    if k == "bad":
        fake = rng.choice(["29/02/2001", "31/04/2026", "30/02/2024", "31/11/2030", "29/02/2090"]) + " 10:00"
        if rng.randint(0, 1):
            left = fake
        else:
            right = fake
    print(left, right)
