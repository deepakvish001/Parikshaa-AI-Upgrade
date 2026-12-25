import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, amount, dear, room, night = A[1], A[2], A[3], A[4], A[5], A[6]
low = high = 0
for i in range(n):
    a, b = rng.randint(0, amount), rng.randint(0, amount)
    p, s = rng.randint(0, dear), rng.randint(0, dear)
    lo = rng.randint(0, room)
    hi = rng.randint(lo, room)
    h = rng.randint(0, night)
    if kind == "open":
        lo, hi = 0, room
    elif kind == "ceiling":
        lo = 0
        hi = rng.randint(0, room)
    elif kind == "waves":
        # cheap days first, dear days later, again and again
        lo, hi = 0, room
        part = (i // max(1, n // 6)) % 2
        p = rng.randint(0, dear // 2) + part * (dear // 2)
        s = rng.randint(0, dear // 2) + part * (dear // 2)
    elif kind == "rising":
        lo, hi = 0, room
        p = s = min(dear, dear * i // max(1, n - 1))
    elif kind == "falling":
        lo, hi = 0, room
        p = s = dear - min(dear, dear * i // max(1, n - 1))
    elif kind == "full":
        a, b = amount, amount
        p, s = rng.randint(0, dear // 10), dear - rng.randint(0, dear // 10)
        lo, hi = 0, room
    elif kind == "drain":
        # a large room, then a very small one
        lo, hi = 0, room
        if rng.random() < 0.4:
            hi = rng.randint(0, max(1, room // 4))
    # keep the limits possible most of the time
    top, bottom = high + a, low - b
    if kind != "wild":
        if kind == "tight":
            lo = rng.randint(max(0, bottom), max(0, top))
            hi = lo + rng.randint(0, 1)
        lo = min(lo, max(0, top), room)
        hi = max(hi, lo, bottom, 0)
    high = min(top, hi)
    low = max(bottom, lo)
    if i == 0:
        print(n)
    print(a, p, b, s, lo, min(hi, 10**6), h)
