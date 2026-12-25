import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
lo, up, dg, mk = "abcdefghijklmnopqrstuvwxyz", "ABCDEFGHIJKLMNOPQRSTUVWXYZ", "0123456789", "-._"
if kind == "mixed":
    pool = lo[:4] + up[:4] + dg[:4] + mk
elif kind == "letters":
    pool = lo + up
elif kind == "digits":
    pool = dg + mk
elif kind == "marks":
    pool = mk + "a"
elif kind == "two":
    pool = "aB"
else:
    pool = lo + up + dg + mk
print("".join(rng.choice(pool) for _ in range(n)))
