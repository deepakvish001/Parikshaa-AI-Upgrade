import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
m = n - 1
if kind == "random":
    s = "".join(rng.choice("RF") for _ in range(m))
elif kind == "rises":
    s = "R" * m
elif kind == "falls":
    s = "F" * m
elif kind == "turns":
    s = "".join("RF"[i % 2] for i in range(m))
elif kind == "mostlyfall":
    s = "".join("R" if rng.random() < 0.02 else "F" for _ in range(m))
elif kind == "tailfall":
    s = "R" * (m // 4) + "F" * (m - m // 4)
else:
    s = "F" * (m - m // 4) + "R" * (m // 4)
print(n)
if n > 1:
    print(s)
