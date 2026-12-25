import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
def rows():
    size = n if kind in ("big", "dash", "same") else rng.randint(1, n)
    res = []
    for _ in range(size):
        if rng.randint(1, 10) <= {"dash": 6, "full": 0, "none": 10}.get(kind, 2):
            res.append("-")
        else:
            res.append("om" if kind == "same" else "".join(rng.choice("abc") for _ in range(rng.randint(1, 3))))
    return res
a, b = rows(), rows()
print(len(a), *a)
print(len(b), *b)
print(q)
for _ in range(q):
    x = 1 if kind == "one" else rng.randint(1, 2)
    real = sum(1 for w in (a if x == 1 else b) if w != "-")
    if kind == "hot":
        print(x, 1)
    elif real and rng.randint(1, 8) > 1:
        print(x, rng.randint(1, real))
    else:
        print(x, rng.randint(1, n))
