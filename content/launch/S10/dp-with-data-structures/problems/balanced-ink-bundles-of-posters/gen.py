import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
D = rng.randint(0, 3)
if kind == "tiny":
    s = "".join(rng.choice("CB") for _ in range(n))
elif kind == "allc":
    s = "C" * n
elif kind == "alt":
    s = ("CB" * n)[:n]; D = rng.randint(0, 1)
elif kind == "zero":
    s = "".join(rng.choice("CB") for _ in range(n)); D = 0
elif kind == "full":
    s = "".join(rng.choice("CB") for _ in range(n)); D = n
elif kind == "hills":
    s = ("C" * 4 + "B" * 4) * (n // 8 + 1); s = s[:n]; D = rng.randint(1, 4)
elif kind == "skew":
    s = "".join("B" if rng.random() < 0.85 else "C" for _ in range(n)); D = rng.randint(1, n)
elif kind == "half":
    s = "C" * (n // 2) + "B" * (n - n // 2); D = rng.randint(1, 30)
else:
    s = "".join(rng.choice("CB") for _ in range(n)); D = rng.randint(1, 100)
D = min(D, n)
print(n, D)
print(s)
