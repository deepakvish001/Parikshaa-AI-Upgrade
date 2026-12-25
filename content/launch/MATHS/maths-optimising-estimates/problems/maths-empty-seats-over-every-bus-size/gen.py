import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "small":
    n = rng.randint(1, int(A[2]))
    a = rng.randint(1, int(A[2]) + 5)
    b = rng.randint(a, a + int(A[3]))
elif kind == "multiple":
    n = 720 * rng.randint(1, 20)
    a = 1
    b = rng.randint(1000, 3000)
elif kind == "large":
    n = rng.randint(10**10, 10**11)
    a = rng.randint(1, 1000)
    b = rng.randint(5 * 10**8, 10**9)
elif kind == "max":
    n = 10**11 - int(A[2])
    a = 1
    b = 10**9
elif kind == "tiny_n":
    n = rng.randint(1, 100)
    a = 1
    b = 10**9 - int(A[2])
elif kind == "middle":
    n = rng.randint(10**8, 10**9)
    a = rng.randint(2, 10**4)
    b = rng.randint(n // 3, n // 2)
print(n, a, b)
