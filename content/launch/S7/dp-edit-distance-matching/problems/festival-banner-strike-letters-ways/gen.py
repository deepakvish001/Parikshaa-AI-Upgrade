import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, n, m = A[1], A[2], A[3]
if kind == "same":
    print("a" * n)
    print("a" * m)
elif kind == "small":
    print("".join(rng.choice("ab") for _ in range(rng.randint(1, n))))
    print("".join(rng.choice("ab") for _ in range(rng.randint(1, m))))
else:
    print("".join(rng.choice("abc") for _ in range(n)))
    print("".join(rng.choice("abc") for _ in range(m)))
