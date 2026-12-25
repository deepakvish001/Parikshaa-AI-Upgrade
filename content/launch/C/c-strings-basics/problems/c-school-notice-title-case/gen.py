import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, width, kind = A[0], A[1], A[2], A[3]
rows = [str(n)]
for _ in range(n):
    length = width if kind == "full" else rng.randint(0, width)
    if kind == "spaces":
        abc = "    aB"
    elif kind == "symbols":
        abc = "aBcD -_'.3,7 "
    elif kind == "single":
        abc = "aBcDeFgH"
    elif kind == "full":
        abc = "a "
    else:
        abc = "abcXYZ 12- "
    if kind == "full":
        rows.append(("a " * width)[:width])
    else:
        rows.append("".join(rng.choice(abc) for _ in range(length)))
print("\n".join(rows))
