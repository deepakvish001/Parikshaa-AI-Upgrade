import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, values, mode = A[1], A[2], A[3]
print(n)
if mode == "chain":
    links = [(i, i + 1) for i in range(1, n + 1)]
    rng.shuffle(links)
    for a, b in links:
        print(a, b)
else:
    for _ in range(n):
        print(rng.randint(1, values), rng.randint(1, values))
