import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
print(t)
def ds(v):
    return sum(int(ch) for ch in str(v))
for _ in range(t):
    if kind in ("small", "nines", "zero", "any", "carries"):
        lo = rng.randint(1, 300)
        hi = lo + rng.randint(0, 900)
        d = rng.randint(1, 1200)
        if kind == "nines":
            d = rng.choice([9, 99, 999, 90, 909, 18])
        x = rng.randint(lo, hi)
        want = ds(x + d) - ds(x)
        if kind == "zero":
            d = 9 * rng.randint(1, 100)
            want = 0
        if kind == "any":
            want = rng.randint(-30, 30)
        if kind == "carries":
            lo = rng.randint(900, 1000)
            hi = lo + rng.randint(0, 200)
            x = rng.randint(lo, hi)
            want = ds(x + d) - ds(x)
    else:
        lo = rng.randint(1, 1000)
        hi = 10**18 - rng.randint(0, 1000)
        d = rng.randint(1, 10**18)
        if kind == "huge_nines":
            d = rng.choice([999999999999999999, 10**18 - 9, 900000000000000000, 99999999999999999, 9])
        if kind == "narrow":
            lo = rng.randint(10**17, 10**18 - 1000)
            hi = lo + rng.randint(0, 1000)
        if kind == "full":
            lo, hi = 1, 10**18
        if kind == "power":
            d = 10 ** rng.randint(0, 18)
            lo = 10 ** rng.randint(10, 18) - rng.randint(0, 5)
            hi = min(10**18, lo + rng.randint(0, 10**18))
        k = rng.randint(0, 18)
        want = ds(d) - 9 * k
        if rng.random() < 0.1:
            want += rng.randint(1, 8)
        want = max(-200, min(200, want))
    print(lo, hi, d, want)
