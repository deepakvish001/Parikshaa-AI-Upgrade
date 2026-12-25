import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
print(n)
for _ in range(n):
    k = rng.choice("TCS") if kind in ("mix", "small", "big") else kind
    if kind == "big":
        x = 1000
        k = rng.choice("TS")
    elif kind == "small":
        x = rng.randint(1, 6)
    else:
        x = rng.randint(0 if k == "T" else 1, 1000 if n > 30 else 12)
    print(k, x)
