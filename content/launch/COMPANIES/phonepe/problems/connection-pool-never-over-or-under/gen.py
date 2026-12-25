import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
M = 5 * 10**5
if kind == "small":
    cap = rng.randint(0, 5); s = rng.randint(0, cap)
    a = rng.randint(0, 7); b = max(0, min(10, s + a - rng.randint(0, cap)))
elif kind == "free":
    cap = rng.randint(0, 6); s = rng.randint(0, cap)
    a = rng.randint(0, 9); b = rng.randint(0, 9)
elif kind == "tight":
    cap = rng.randint(1, 2); s = rng.randint(0, cap)
    a = rng.randint(3, 12); b = max(0, s + a - rng.randint(0, cap))
elif kind == "roomy":
    cap = rng.randint(15, 30); s = rng.randint(0, cap)
    a = rng.randint(0, 8); b = rng.randint(0, 8)
elif kind == "zero":
    cap = rng.randint(0, 3); s = rng.randint(0, cap)
    a = rng.choice([0, 1]); b = rng.choice([0, 1])
else:
    a = M - rng.randint(0, 3); b = M - rng.randint(0, 3)
    if kind == "narrow":
        cap = rng.randint(6, 12)
    elif kind == "mid":
        cap = rng.randint(500, 3000)
    elif kind == "wide":
        cap = 2 * 10**6
    elif kind == "one":
        cap = rng.choice([1, 2])
    else:
        cap = 10**5
    s = rng.randint(0, min(cap, 10**5))
    if kind == "wide":
        s = rng.randint(0, 100)
    b = max(0, min(M, s + a - rng.randint(0, cap) if cap < a else b))
print(cap, s, a, b)
