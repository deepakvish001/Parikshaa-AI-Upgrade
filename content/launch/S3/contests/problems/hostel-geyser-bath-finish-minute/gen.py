import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
q = A[2]
print(q)
for _ in range(q):
    if kind == "small":
        w, r = rng.randint(1, 6), rng.randint(1, 6)
        t, d = rng.randint(0, 40), rng.randint(1, w + 2)
    elif kind == "fit":
        w, r = rng.randint(1, 8), rng.randint(1, 8)
        d = rng.randint(1, w)
        t = rng.randint(0, 5) * (w + r) + rng.choice([w - d, w - d + 1, 0, w, w + r - 1]) % (w + r)
    elif kind == "any":
        w, r, t, d = rng.randint(1, 10**9), rng.randint(1, 10**9), rng.randint(0, 10**9), rng.randint(1, 10**9)
    elif kind == "huge":
        w, r = rng.randint(9 * 10**8, 10**9), rng.randint(9 * 10**8, 10**9)
        d = rng.randint(w - 1000, w)
        t = rng.randint(9 * 10**8, 10**9)
    else:
        w, r = rng.randint(1, 10**5), rng.randint(1, 10**5)
        d = rng.randint(1, w)
        t = rng.randint(0, 4000) * (w + r) + (w - d + rng.randint(0, 1)) % (w + r)
    print(w, r, t, d)
