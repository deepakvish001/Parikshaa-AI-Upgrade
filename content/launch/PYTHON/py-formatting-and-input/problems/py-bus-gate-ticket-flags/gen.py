import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
print(n)
for _ in range(n):
    t = "1" if kind == "allpaid" else "0" if kind in ("nopaid", "kids") else str(rng.randint(0, 1))
    c = "1" if kind == "kids" else "0" if kind == "adults" else str(rng.randint(0, 1))
    print(t, c)
