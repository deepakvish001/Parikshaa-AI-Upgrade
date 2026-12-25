import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, n, top, k = A[1], A[2], A[3], A[4]
LIM = 10**18


def built(limit, pick):
    big, small = rng.randint(1, 4), 0
    while True:
        q = pick()
        if q * big + small > limit:
            break
        big, small = q * big + small, big
    if small == 0:
        small = big
    return big, small


def near():
    step = k + 1 if k < 1000 else 1000
    return max(1, rng.choice([1, 2, 3, step - 1, step, step + 1, 2 * step, k, 3, 1]))


shelves = []
for i in range(n):
    if kind == "small":
        p = (rng.randint(1, top), rng.randint(1, top))
    elif kind == "equal":
        x = rng.randint(1, top)
        p = (x, x)
    elif kind == "built":
        p = built(top, near)
    elif kind == "ones":
        p = built(top, lambda: rng.choice([1, 1, 1, 2]))
    elif kind == "rand":
        p = (rng.randint(1, LIM), rng.randint(1, LIM))
    elif kind == "one":
        p = (rng.randint(LIM // 2, LIM), rng.randint(1, 3))
    elif kind == "fib":
        x, y = 1, 1
        while x + y <= LIM:
            x, y = x + y, x
        p = (x, y)
        for _ in range(rng.randint(0, 3)):
            p = (p[1], p[0] - p[1])
    elif kind == "full":
        p = (LIM, LIM - rng.randint(0, 5))
    else:
        p = built(top, near)
    if rng.random() < 0.5:
        p = (p[1], p[0])
    shelves.append(p)
if kind == "pairs":
    shelves = shelves[: n // 2]
    shelves = shelves + [(y, x) for x, y in shelves]
    if len(shelves) < n:
        shelves.append((7, 7))
    rng.shuffle(shelves)
if kind == "lastodd":
    shelves = [built(top, near)] * (n - 1) + [(LIM, 1)]
print(n, k)
for x, y in shelves:
    print(x, y)
