import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[2]
n = A[1]


def back(bits):
    return "".join("G" if b ^ (i & 1) else "W" for i, b in enumerate(bits))


def rand(k):
    bits = [1] * k + [0] * (n - k)
    rng.shuffle(bits)
    return bits


if kind == "random":
    a = "".join(rng.choice("GW") for _ in range(n))
    b = "".join(rng.choice("GW") for _ in range(n))
elif kind == "same":
    k = rng.randint(0, n)
    a, b = back(rand(k)), back(rand(k))
elif kind == "equal":
    a = "".join(rng.choice("GW") for _ in range(n))
    b = a
elif kind == "off":
    k = rng.randint(0, n - 1)
    a, b = back(rand(k)), back(rand(k + 1))
elif kind == "far":
    k = n // 2
    a = back([1] * k + [0] * (n - k))
    b = back([0] * (n - k) + [1] * k)
    if A[0] % 2:
        a, b = b, a
elif kind == "cross":
    k = n // 4
    bits = [1] * k + [0] * (n - 2 * k) + [1] * k
    mid = [0] * ((n - 2 * k) // 2) + [1] * (2 * k)
    mid += [0] * (n - len(mid))
    a, b = back(bits), back(mid)
else:
    a, b = "G" * n, "W" * n
print(n)
print(a)
print(b)
