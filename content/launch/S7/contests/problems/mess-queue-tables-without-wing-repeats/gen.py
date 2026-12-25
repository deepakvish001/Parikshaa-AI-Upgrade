import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, top, kind = A[1], A[2], A[3]
if kind == "distinct":
    base = rng.randint(1, 10**9 - n)
    w = [base + i for i in range(n)]
    rng.shuffle(w)
elif kind == "cycle":
    w = [1 + i % top for i in range(n)]
elif kind == "same":
    w = [rng.randint(1, 10**9)] * n
elif kind == "pairs":
    w = [1 + i // 2 for i in range(n)]
elif kind == "latetwin":
    w = [i + 1 for i in range(n)]
    for _ in range(max(1, n // top)):
        i = rng.randrange(1, n)
        w[i] = w[max(0, i - rng.randint(2, top))]
elif kind == "huge":
    w = [10**9 - rng.randrange(top) for _ in range(n)]
else:
    w = [rng.randint(1, top) for _ in range(n)]
print(n)
print(*w)
