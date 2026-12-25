import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
def score():
    if kind == "big":
        return rng.choice([2000000000, 1999999999, 1500000000])
    if kind == "neg":
        return rng.choice([-2000000000, -50, -1, 0])
    if kind == "fifty":
        return rng.choice([49, 50, 51])
    return rng.choice([rng.randint(-10, 120), 0, 50, rng.randint(-2000000000, 2000000000)])
for _ in range(q):
    k = 6 if kind == "big" else rng.choice([0, 0, 1]) if kind == "none" else rng.randint(0, 6)
    print(k, *[score() for _ in range(k)])
