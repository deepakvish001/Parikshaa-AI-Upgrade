import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, d = A[1], A[2]
kind = A[3]
if kind == "divides":
    d = rng.choice([x for x in range(1, n) if n % x == 0])
elif kind == "shares":
    d = rng.choice([x for x in range(1, n) if __import__("math").gcd(n, x) > 1] or [1])
elif kind == "any":
    d = rng.randint(1, n - 1)
print(n, d)
