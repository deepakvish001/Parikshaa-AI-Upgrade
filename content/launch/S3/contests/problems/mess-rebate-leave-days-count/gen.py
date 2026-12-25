import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, k = A[1], A[2], A[3]
if kind == "random":
    s = "".join(rng.choice("PAAH") for _ in range(n))
elif kind == "long":
    s = "".join(rng.choice("AAAAAAAHHP") for _ in range(n))
elif kind == "holidays":
    s = "".join(rng.choice("HHHAP") for _ in range(n))
elif kind == "blocks":
    s = ""
    while len(s) < n:
        for _ in range(rng.choice([k - 1, k, k + 1, 1])):
            s += "A" + "H" * rng.choice([0, 0, 1, 2])
        s += "P"
    s = s[:n]
elif kind == "tail":
    s = "P" * (n // 2) + "H" + "A" * (n - n // 2 - 1)
else:
    s = kind * n
print(k)
print(s)
