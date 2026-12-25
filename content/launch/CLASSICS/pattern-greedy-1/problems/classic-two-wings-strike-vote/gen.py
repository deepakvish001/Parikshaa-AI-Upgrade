import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "random":
    s = "".join(rng.choice("NT") for _ in range(n))
elif kind == "half":
    cells = ["N"] * (n // 2) + ["T"] * (n - n // 2)
    rng.shuffle(cells)
    s = "".join(cells)
elif kind == "blocks":
    a = n // 2
    s = "N" * a + "T" * (n - a) if rng.random() < 0.5 else "T" * a + "N" * (n - a)
elif kind == "early":
    a = max(1, n * 45 // 100)
    x, y = ("N", "T") if rng.random() < 0.5 else ("T", "N")
    s = x * a + y * (n - a)
elif kind == "turns":
    s = ("NT" * n)[:n] if rng.random() < 0.5 else ("TNN" * n)[:n]
elif kind == "runs":
    s = ""
    while len(s) < n:
        s += rng.choice("NT") * rng.randint(1, 4)
    s = s[:n]
elif kind == "rare":
    s = "".join("N" if rng.random() < 0.3 else "T" for _ in range(n))
else:
    s = rng.choice("NT") * n
print(s)
