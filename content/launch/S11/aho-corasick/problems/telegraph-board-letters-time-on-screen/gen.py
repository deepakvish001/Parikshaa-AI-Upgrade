import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
LIMIT = 10**5
if kind in ("mix", "erase", "dup", "big"):
    letters = "abc"[: rng.randint(1, 3)]
    p = 0.45 if kind == "erase" else 0.2
    keys = "".join("<" if rng.random() < p else rng.choice(letters) for _ in range(n))
    top = max(1, min(6, LIMIT // m))
    words = ["".join(rng.choice(letters) for _ in range(rng.randint(1, top))) for _ in range(m)]
    if kind == "dup":
        words = [words[rng.randrange(max(1, m // 3))] for _ in range(m)]
elif kind == "nest":
    keys = "".join("<" if rng.random() < 0.15 else "a" for _ in range(n))
    words = ["a" * (i % 6 + 1) for i in range(m)]
elif kind == "same":
    keys = "a" * n
    words = ["a"] + ["a" * i for i in range(2, m + 1)]
elif kind == "rewalk":
    h = n // 2
    keys = "a" * h + "b<" * ((n - h) // 2) + "a" * ((n - h) % 2)
    words = ["a" * h] + ["c"] * (m - 1)
elif kind == "many":
    keys = "".join(rng.choice("ab") for _ in range(n))
    words = ["".join(rng.choice("ab") for _ in range(3)) for _ in range(m)]
else:
    keys = "<" * n
    words = ["a"] * m
print(n, m)
print(keys)
for w in words:
    print(w)
