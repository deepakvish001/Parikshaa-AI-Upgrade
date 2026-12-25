import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, n, kind = A[1], A[2], A[3]
print(t)
left = 6000
for _ in range(t):
    m = n if kind in ("even", "odd", "full") else rng.randint(0, n)
    m = min(m, left)
    left -= m
    print(m)
    for j in range(m):
        ppl = 5 if kind == "tie" else rng.randint(0, 1) if kind == "even" else j % 1001 if kind == "rise" else rng.randint(0, 1000)
        print(rng.randint(1, 100000), ppl)
