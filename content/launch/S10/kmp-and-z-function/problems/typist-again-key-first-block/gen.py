import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, c, kind = A[1], A[2], A[3]
if kind == "same":
    s = "a" * n
elif kind == "rand":
    s = "".join(rng.choice("ab") for _ in range(n))
elif kind == "per":
    block = "".join(rng.choice("ab") for _ in range(rng.randint(1, max(1, min(6, n)))))
    cut = rng.randint(n // 2, n)
    s = (block * (n // len(block) + 1))[:cut]
    s += "".join(rng.choice("abc") for _ in range(n - cut))
elif kind == "nest":
    unit = "a" * rng.randint(1, 4) + "b"
    big = unit * rng.randint(2, 4) + "c"
    s = (big * (n // len(big) + 1))[:n]
elif kind == "long":
    size = max(1, n // rng.randint(2, 5))
    block = "".join(rng.choice("abcd") for _ in range(size))
    s = (block * (n // size + 1))[:n]
else:
    s = ("a" * (n // 2) + "b" + "a" * n)[:n]
print(n, c)
print(s)
