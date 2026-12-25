import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
codes = {"all": list(range(11)), "logic": [0, 1, 2, 3, 4], "run": [0, 5, 6, 7], "odd": [8, 9, 10, 0, 7], "one": [A[0] % 11]}[kind]
print(q)
for _ in range(q):
    print(rng.choice(codes), rng.choice([rng.randint(-5, 5), rng.randint(-10**9, 10**9)]))
