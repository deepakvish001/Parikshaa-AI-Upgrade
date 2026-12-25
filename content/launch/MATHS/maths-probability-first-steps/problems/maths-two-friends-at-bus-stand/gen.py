import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
big = 10**6
cases = []
for i in range(n):
    if kind == "small":
        P, Q = rng.randint(1, 8), rng.randint(1, 8)
        a, b = rng.randint(0, 9), rng.randint(0, 9)
    elif kind == "uneven":
        P, Q = rng.randint(1, 3), rng.randint(5, 30)
        a, b = rng.randint(0, 6), rng.randint(0, 6)
    elif kind == "edge":
        P, Q = rng.randint(1, 6), rng.randint(1, 6)
        a = rng.choice([0, Q, Q - 1, Q + 1, max(0, Q - P)])
        b = rng.choice([0, P, P - 1, P + 1, max(0, P - Q)])
    elif kind == "large":
        P, Q = rng.randint(big // 2, big), rng.randint(big // 2, big)
        a, b = rng.randint(0, big // 2), rng.randint(0, big // 2)
    else:
        P, Q = big - rng.randint(0, 3), big - rng.randint(0, 3)
        a, b = rng.randint(0, 5), rng.randint(0, 5)
    cases.append((P, Q, a, b))
print(n)
for c in cases:
    print(*c)
