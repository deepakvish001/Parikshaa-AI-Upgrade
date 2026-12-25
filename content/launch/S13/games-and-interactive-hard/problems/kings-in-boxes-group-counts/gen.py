import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "random":
    t = [rng.randint(0, 1) for _ in range(n)]
elif kind == "full":
    t = [1] * n
elif kind == "none":
    t = [0] * n
elif kind == "one":
    t = [0] * n
    t[rng.randrange(n)] = 1
elif kind == "onegap":
    t = [1] * n
    t[rng.randrange(n)] = 0
elif kind == "alternate":
    t = [i % 2 for i in range(n)]
elif kind == "few":
    t = [int(rng.random() < 0.1) for _ in range(n)]
elif kind == "most":
    t = [int(rng.random() < 0.9) for _ in range(n)]
elif kind == "last":
    t = [int(i >= n - max(1, n // 8)) for i in range(n)]
elif kind == "ends":
    t = [int(i in (0, n - 1)) for i in range(n)]
print(n)
print("".join(map(str, t)))
