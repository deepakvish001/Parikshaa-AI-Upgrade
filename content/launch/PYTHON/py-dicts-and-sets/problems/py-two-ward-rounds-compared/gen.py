import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[3]
n, m = A[1], A[2]
if kind == "disjoint":
    a = ["P%d" % (100000 + i) for i in range(n)]
    b = ["P%d" % (500000 + i) for i in range(m)]
elif kind == "same":
    a = ["P%d" % (100000 + i) for i in range(n)]
    b = a[:m]
    b += [a[0]] * (m - len(b)) if a else []
elif kind == "inside":
    b = ["P%d" % (100000 + i) for i in range(m)]
    a = [rng.choice(b) for _ in range(n)] if b else []
elif kind == "one":
    a = ["P7"] * n
    b = ["P7" if rng.random() < 0.5 else "P70"] * m
else:
    top = max(1, (n + m) * 2 // 3)
    a = ["P%d" % rng.randint(1, top) for _ in range(n)]
    b = ["P%d" % rng.randint(1, top) for _ in range(m)]
rng.shuffle(a)
rng.shuffle(b)
print(len(a), *a)
print(len(b), *b)
