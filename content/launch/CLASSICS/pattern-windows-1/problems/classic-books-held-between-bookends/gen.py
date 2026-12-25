import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
if kind == "half":
    s = "".join(rng.choice("b|") for _ in range(n))
elif kind == "sparse":
    s = "".join("|" if rng.random() < 0.15 else "b" for _ in range(n))
elif kind == "nomarks":
    s = "b" * n
elif kind == "allmarks":
    s = "|" * n
elif kind == "ends":
    s = ("|" + "b" * (n - 2) + "|") if n >= 2 else "|"
else:
    s = "".join("|" if i % 7 == 3 else "b" for i in range(n))
print(n, q)
print(s)
for _ in range(q):
    if A[4] == "long":
        l = rng.randint(1, min(3, n))
        r = rng.randint(max(l, n - 2), n)
    else:
        l = rng.randint(1, n)
        r = rng.randint(l, n)
    print(l, r)
