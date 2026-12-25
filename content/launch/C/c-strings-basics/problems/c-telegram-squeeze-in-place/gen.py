import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, size, kind = A[0], A[1], A[2], A[3]
rows = [str(t)]
for _ in range(t):
    n = size if kind in ("front", "middle", "allspace", "mixed", "clean") else rng.randint(0, size)
    if kind == "front":
        s = " " * (n // 2) + "a" * (n - n // 2)
    elif kind == "middle":
        s = "a" + " " * (n // 2) + "b" * (n - n // 2 - 1)
    elif kind == "allspace":
        s = " " * n
    elif kind == "clean":
        s = ("ab " * n)[:n]
    elif kind == "mixed":
        s = "".join(rng.choice("    a.b,?!") for _ in range(n))
    elif kind == "punct":
        s = "".join(rng.choice("  .,?a!;") for _ in range(n))
    else:
        s = "".join(rng.choice("   abZ.,?") for _ in range(n))
    rows.append(s)
print("\n".join(rows))
