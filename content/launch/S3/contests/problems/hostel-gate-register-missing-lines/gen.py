import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "random":
    s = "".join(rng.choice("IO") for _ in range(n))
elif kind == "good":
    s = ("OI" * n)[: n - n % 2] or "O"
elif kind == "holes":
    s = list(("OI" * n)[:n])
    for _ in range(max(1, n // 5)):
        if len(s) > 1:
            s.pop(rng.randrange(len(s)))
    s = "".join(s)
elif kind == "shifted":
    s = ("IO" * n)[:n]
elif kind == "mostlyo":
    s = "".join(rng.choice("OOOOI") for _ in range(n))
else:
    s = kind * n
print(s)
