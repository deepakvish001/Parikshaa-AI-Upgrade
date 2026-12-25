import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
for _ in range(q):
    d = {"early": rng.randint(0, 14), "edge": rng.randint(13, 17), "big": rng.randint(9000, 10000)}.get(kind, rng.randint(0, 40))
    first = {"dfirst": "D", "cfirst": "C"}.get(kind, rng.choice("DC"))
    print(d, rng.randint(1, 5), first)
