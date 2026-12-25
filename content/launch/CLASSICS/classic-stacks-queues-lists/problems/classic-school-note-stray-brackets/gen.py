import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
n = A[2]
if kind == "mix":
    s = "".join(rng.choice("()()ab") for _ in range(n))
elif kind == "open":
    s = "".join(rng.choice("(((a)") for _ in range(n))
elif kind == "close":
    s = "".join(rng.choice("()))b") for _ in range(n))
elif kind == "brackets":
    s = "".join(rng.choice("()") for _ in range(n))
elif kind == "allopen":
    s = "(" * n
elif kind == "allclose":
    s = ")" * n
elif kind == "deep":
    s = "(" * (n // 2) + "x" + ")" * (n // 2 - 1)
elif kind == "reversed":
    s = ")" * (n // 2) + "(" * (n // 2)
else:
    s = ("(" + "(a)") * (n // 4)
print(s)
