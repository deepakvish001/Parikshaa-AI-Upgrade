import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "nines":
    s = [rng.choice("789") for _ in range(n)]
elif kind == "zeros":
    s = ["0"] * n
else:
    s = [rng.choice("0123456789") for _ in range(n)]
if kind == "first":
    at = 0
elif kind == "last":
    at = n - 1
elif kind in ("tripled", "nines") and n >= 3:
    at = n - 3 * rng.randint(1, n // 3)
else:
    at = rng.randrange(n)
s[at] = "?"
print("".join(s))
