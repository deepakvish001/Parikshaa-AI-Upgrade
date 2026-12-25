import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
n = A[2]
p, q, r = 1, 1, 1
if kind == "one":
    text = "".join(rng.choice("SAG") for _ in range(n))
elif kind == "small":
    p, q, r = rng.randint(1, 3), rng.randint(1, 3), rng.randint(1, 3)
    text = "".join(rng.choice("SAG") for _ in range(n))
elif kind == "block":
    p, q, r = rng.randint(1, 3), rng.randint(1, 3), rng.randint(1, 3)
    k = rng.choice([1, 2])
    p, q, r = p * k, q * k, r * k
    unit = list("S" * (p // k) + "A" * (q // k) + "G" * (r // k))
    text = ""
    while len(text) < n:
        rng.shuffle(unit)
        text += "".join(unit)
    text = text[:n]
elif kind == "cycle":
    text = ("SAG" * n)[:n]
elif kind == "big":
    p, q, r = 100, 99, 98
    text = ("S" * p + "A" * q + "G" * r) * (n // 297 + 1)
    text = text[:n]
elif kind == "wrap":
    text = "S" + "G" * 1001
    text += "".join(rng.choice("SAG") for _ in range(n - len(text)))
elif kind == "alls":
    text = "S" * n
elif kind == "noa":
    p, q, r = 2, 3, 5
    text = "".join(rng.choice("SG") for _ in range(n))
print(len(text), p, q, r)
print(text)
