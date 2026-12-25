import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, n = A[1], A[2]
if kind == "small":
    n = rng.randint(1, n)
    s = "".join(rng.choice("TCS") for _ in range(n))
    k = rng.choice([0, 0, 1, 1, 2, 3, n]) % (n + 1)
elif kind == "runs":
    s = ""
    while len(s) < n:
        s += rng.choice("TTCCS") * rng.randint(1, 5)
    s = s[:n]
    k = rng.randint(0, min(4, n))
elif kind == "random":
    s = "".join(rng.choice("TCS") for _ in range(n))
    k = rng.choice([0, 1, 7, 100])
elif kind == "tea":
    s = "T" * n
    k = 1
elif kind == "zero":
    s = "S" * n
    k = 0
elif kind == "waves":
    s = "".join(("T" if (i // 500) % 2 == 0 else "C") for i in range(n))
    k = 3
elif kind == "late":
    s = "C" * (n // 2) + "T" * (n - n // 2)
    k = 0
else:
    s = "".join(rng.choice("TTTCS") for _ in range(n))
    k = n // 3
print(n, k)
print(s)
