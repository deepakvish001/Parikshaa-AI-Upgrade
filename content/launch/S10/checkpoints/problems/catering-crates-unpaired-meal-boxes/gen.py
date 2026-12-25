import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, top, kind = A[1], A[2], A[3]
if kind == "random":
    row = [rng.randint(1, top) for _ in range(n)]
elif kind == "same":
    row = [top] * n
elif kind == "all":
    row = [i + 1 for i in range(n)]
    rng.shuffle(row)
elif kind == "pairs":
    row = [i // 2 % top + 1 for i in range(n)]
elif kind == "mirror":
    half = [rng.randint(1, top) for _ in range(n // 2)]
    row = half + [top] * (n % 2) + half[::-1]
elif kind == "cycle":
    row = [i % top + 1 for i in range(n)]
elif kind == "ends":
    row = [1] + [rng.randint(2, max(2, top)) for _ in range(n - 2)] + [1]
else:
    row = [1 if i % (n // 3 + 1) == 0 else 2 for i in range(n)]
print(len(row))
print(*row)
