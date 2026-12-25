import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

k, top, kind = A[1], A[2], A[3]
if kind == "equal":
    c = [top] * k
elif kind == "two":
    low = rng.randint(1, top)
    c = [rng.choice([low, top]) for _ in range(k)]
elif kind == "down":
    c = sorted((rng.randint(1, top) for _ in range(k)), reverse=True)
elif kind == "near":
    c = [top - rng.randint(0, min(top - 1, 3)) for _ in range(k)]
elif kind == "one":
    c = [rng.randint(1, 3) for _ in range(k)]
    c[rng.randrange(k)] = top
elif kind == "small":
    c = [rng.randint(1, min(top, 4)) for _ in range(k - 1)] + [top]
    rng.shuffle(c)
else:
    c = [rng.randint(1, top) for _ in range(k)]
print(k)
print(*c)
