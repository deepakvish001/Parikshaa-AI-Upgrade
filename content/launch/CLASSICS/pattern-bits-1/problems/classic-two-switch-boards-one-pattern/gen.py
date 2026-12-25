import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
print(t)
top = 10**9
for _ in range(t):
    if kind == "small":
        a, b, c = rng.randint(0, 15), rng.randint(0, 15), rng.randint(0, 15)
    elif kind == "big":
        a, b, c = rng.randint(0, top), rng.randint(0, top), rng.randint(0, top)
    elif kind == "both_off":
        a = rng.randint(0, top)
        b = a
        c = rng.choice([0, rng.randint(0, 7)])
    elif kind == "already":
        a, b = rng.randint(0, 2**29), rng.randint(0, 2**29)
        c = a | b
    elif kind == "long_board":
        a, b, c = rng.randint(2**28, top), rng.randint(2**28, top), rng.randint(0, 7)
    elif kind == "long_target":
        a, b, c = rng.randint(0, 7), rng.randint(0, 7), rng.randint(2**29, top)
    else:
        a, b, c = [rng.choice([0, 1, top, 2**29, 2**29 - 1]) for _ in range(3)]
    print(a, b, c)
