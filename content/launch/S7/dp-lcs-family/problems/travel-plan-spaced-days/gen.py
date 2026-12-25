# Args: seed n m letters lo hi  (random calendar and plan)
#   or: seed mode n m  with mode "huge" (one letter and any gap: the count wraps the modulus many
#       times), "fixed" (lo equals hi), "exact" (matching days exactly hi apart), "never" (the plan
#       needs more days than there are), "window" (one letter, a wide window far from zero)
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

if isinstance(A[1], str):
    mode, n, m = A[1], A[2], A[3]
    if mode == "huge":
        lo, hi, s, t = 1, 5000, "a" * n, "a" * m
    elif mode == "fixed":
        lo = hi = 7
        s = "".join(rng.choice("ab") if rng.random() < 0.05 else "a" for _ in range(n))
        t = "a" * m
    elif mode == "exact":
        lo, hi = 2, 25
        s = ("a" + "x" * (hi - 1)) * (n // hi)
        t = "a" * m
    elif mode == "never":
        lo, hi, s, t = 100, 5000, "a" * n, "a" * m
    else:
        lo, hi, s, t = 3, 2000, "a" * n, "a" * m
    print(lo, hi)
    print(s)
    print(t)
    sys.exit()

n, m, letters, lo, hi = A[1], A[2], A[3], A[4], A[5]
print(lo, hi)
for size in (n, m):
    print("".join(rng.choice("abcdefghijklmnopqrstuvwxyz"[:letters]) for _ in range(size)))
