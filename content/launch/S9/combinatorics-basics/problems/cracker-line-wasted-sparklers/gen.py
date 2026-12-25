import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "marks":
    s = "?" * n
elif kind == "nomarks":
    s = "".join(rng.choice("01") for _ in range(n))
elif kind == "bombs_first":
    s = "1" * (n // 2) + "?" * (n - n // 2 - n // 4) + "0" * (n // 4)
elif kind == "sparklers_first":
    s = "0" * (n // 2) + "1" * (n - n // 2)
elif kind == "ones_zeros":
    s = "1" * (n // 2) + "0" * (n - n // 2)
elif kind == "few":
    s = list(rng.choice("01") for _ in range(n))
    for _ in range(min(n, 2)):
        s[rng.randrange(n)] = "?"
    s = "".join(s)
else:
    s = "".join(rng.choice("01??") for _ in range(n))
q = s.count("?")
how = A[3] if len(A) > 3 else "any"
r = {"zero": 0, "all": q, "half": q // 2}.get(how, rng.randint(0, q))
print(n, r)
print(s)
