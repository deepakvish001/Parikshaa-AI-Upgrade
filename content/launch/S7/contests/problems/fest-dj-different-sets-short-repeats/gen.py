import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, kind = A[1], A[2], A[3]
letters = "abcdefghijklmnopqrstuvwxyz"
if kind == "one":
    s = "a" * n
elif kind == "two":
    s = "".join(rng.choice("ab") for _ in range(n))
elif kind == "three":
    s = "".join(rng.choice("abc") for _ in range(n))
elif kind == "alt":
    s = ("ab" * n)[:n]
elif kind == "blocks":
    s = ""
    while len(s) < n:
        s += rng.choice("abc") * rng.randint(1, 2 * k + 2)
    s = s[:n]
elif kind == "cycle":
    s = (letters * (n // 26 + 1))[:n]
elif kind == "heavy":
    s = "".join("a" if rng.random() < 0.8 else rng.choice("bz") for _ in range(n))
else:
    s = "".join(rng.choice(letters) for _ in range(n))
print(n, k)
print(s)
