import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
names = []
while len(names) < n:
    w = "".join(rng.choice("abcdfgh" if kind == "repeat" else "abcdefghij") for _ in range(1 if kind == "repeat" else rng.randint(1, 8)))
    if w != "end":
        names.append(w)
print(n, q)
print(*names)
if kind == "one":
    print(*[1] * q)
elif kind == "turns":
    print(*[1 + i % 2 for i in range(q)])
elif kind == "late":
    print(*[1 if i < q // 2 else 2 for i in range(q)])
else:
    print(*[rng.randint(1, 2) for _ in range(q)])
