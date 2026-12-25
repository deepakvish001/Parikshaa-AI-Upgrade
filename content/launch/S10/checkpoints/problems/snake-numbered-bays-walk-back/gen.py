import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, q = A[1], A[2]
if kind == "tiny":
    w, top = rng.randint(1, 3), 12
elif kind == "small":
    w, top = rng.randint(2, 8), 60
elif kind == "one":
    w, top = 1, 30
elif kind == "wide":
    w, top = rng.randint(20, 40), 80
elif kind == "narrow":
    w, top = rng.choice([1, 2, 3]), 10**9
elif kind == "huge":
    w, top = rng.randint(5 * 10**8, 10**9), 10**9
else:
    w, top = rng.randint(1, 10**5), 10**9
print(w, q)
for _ in range(q):
    if kind in ("narrow",):
        x, y = rng.randint(top - 1000, top), rng.randint(top - 1000, top)
        if rng.random() < 0.5:
            y = rng.randint(1, 1000)
    elif kind == "huge":
        x, y = rng.randint(1, top), rng.randint(1, top)
    else:
        x, y = rng.randint(1, top), rng.randint(1, top)
        if rng.random() < 0.3:
            y = max(1, min(top, x + rng.randint(-2, 2)))
    print(x, y)
