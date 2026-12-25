import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
letters = "abcdefghijklmnopqrstuvwxyz"
g = rng.randint(0, max(0, n // 4))
if kind == "zero":
    g = 0
if kind in ("two", "zero"):
    s = "".join(rng.choice("ab") for _ in range(n))
elif kind == "three":
    s = "".join(rng.choice("abc") for _ in range(n))
elif kind == "same":
    s = "a" * n
    g = rng.choice([0, 1, 7])
elif kind == "period":
    p = rng.randint(2, 8)
    unit = "".join(rng.choice("abc") for _ in range(p))
    s = list((unit * (n // p + 1))[:n])
    g = (p - rng.randint(2, p)) % p
    for _ in range(n // 40):
        s[rng.randrange(n)] = rng.choice("abc")
    s = "".join(s)
elif kind == "planted":
    size = max(1, n // 3)
    g = rng.randint(0, max(0, n - 2 * size))
    motif = [rng.choice(letters) for _ in range(size)]
    second = motif[:]
    second[rng.randrange(size)] = rng.choice(letters)
    s = "".join(motif + [rng.choice(letters) for _ in range(g)] + second)
    s = (s + "a" * n)[:n]
elif kind == "rare":
    s = ["a"] * n
    for _ in range(max(1, n // 25)):
        s[rng.randrange(n)] = "b"
    s = "".join(s)
    g = rng.randint(0, 3)
elif kind == "wide":
    g = n - rng.randint(2, 6)
    s = "".join(rng.choice("ab") for _ in range(n))
    g = max(0, g)
else:
    s = "".join(rng.choice(letters) for _ in range(n))
print(n, g)
print(s)
