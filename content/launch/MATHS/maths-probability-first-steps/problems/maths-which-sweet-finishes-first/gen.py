import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
big = 10**6
cases = []
for i in range(t):
    if kind == "small":
        a, b, c = rng.randint(1, 6), rng.randint(1, 6), rng.randint(1, 6)
    elif kind == "equal":
        a = b = c = rng.randint(1, 6)
    elif kind == "one":
        a, b, c = 1, 1, 1
        x = rng.randint(2, 12)
        a, b, c = rng.sample([x, 1, 1], 3)
    elif kind == "two":
        x, y = rng.randint(1, 7), rng.randint(1, 7)
        a, b, c = rng.sample([x, x, y], 3)
    elif kind == "large":
        a, b, c = rng.randint(1, big), rng.randint(1, big), rng.randint(1, big)
    elif kind == "skew":
        a, b, c = rng.sample([big - rng.randint(0, 9), rng.randint(1, 5), rng.randint(1, big)], 3)
    else:
        a, b, c = big - rng.randint(0, 3), big - rng.randint(0, 3), big - rng.randint(0, 3)
    cases.append((a, b, c))
print(t)
for x in cases:
    print(*x)
