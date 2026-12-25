import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
t = int(A[2])
print(t)
for _ in range(t):
    if kind == "tiny":
        n = rng.randint(0, 40)
        r = rng.randint(0, n)
        b = rng.randint(2, 12)
    elif kind == "small":
        n = rng.randint(0, 300)
        r = rng.randint(0, n)
        b = rng.choice([4, 6, 8, 9, 10, 12, 18, 24, 27, 36, 50, 60])
    elif kind == "power":
        n = rng.choice([8, 16, 32, 64, 128, 256, 81, 243, 125])
        r = rng.choice([0, 1, 2, 3, n // 2, n - 1, n])
        b = rng.choice([2, 4, 8, 16, 3, 9, 6, 12, 45, 5])
    elif kind == "large":
        n = rng.randint(10**14, 10**15)
        r = rng.randint(0, n)
        b = rng.randint(2, 10**6)
    elif kind == "powers":
        p = rng.choice([2, 3, 5, 7])
        k = 1
        while p ** (k + 1) <= 10**15:
            k += 1
        n = p ** rng.randint(k - 3, k)
        r = rng.choice([1, p, n // p, n - 1, rng.randint(0, n)])
        b = p ** rng.randint(1, 3) * rng.choice([1, 11, 13])
    elif kind == "primes":
        n = rng.randint(10**14, 10**15)
        r = rng.randint(n // 3, n // 2)
        b = rng.choice([999983, 999979, 2 * 499979, 524288, 3 ** 12, 510510, 720720, 997 * 997])
    else:
        n = 10**15 - rng.randint(0, 100)
        r = n // 2
        b = rng.choice([2, 10, 6, 12, 1000000, 9699690 // 19])
    print(n, r, b)
