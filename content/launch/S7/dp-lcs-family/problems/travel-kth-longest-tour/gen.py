import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, alpha, mode = A[1], A[2], A[3], A[4]
letters = "abcdefghijklmnopqrstuvwxyz"[:alpha]
if mode >= 2:
    a = "".join("".join(rng.sample("abc", 3)) for _ in range(n // 3))
    b = "".join("".join(rng.sample("abc", 3)) for _ in range(m // 3))
else:
    a = "".join(rng.choice(letters) for _ in range(n))
    b = "".join(rng.choice(letters) for _ in range(m))
print(a)
print(b)
print(10**12 if mode == 3 else rng.randint(1, 4) if mode == 0 else rng.choice([1, 7, 1000, 10**6, 10**12]))
