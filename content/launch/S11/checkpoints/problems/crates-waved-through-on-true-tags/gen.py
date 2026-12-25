import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "random":
    t = [rng.randint(0, n) for _ in range(n)]
elif kind == "small":
    t = [rng.randint(0, 3) for _ in range(n)]
elif kind == "zero":
    t = [0] * n
elif kind == "never":
    t = [n] * n
elif kind == "index":
    t = list(range(n))
elif kind == "half":
    t = [i // 2 for i in range(n)]
elif kind == "near":
    t = [max(0, min(n, i // 2 + rng.randint(-2, 2))) for i in range(n)]
elif kind == "low":
    t = [rng.randint(0, i) for i in range(n)]
elif kind == "waves":
    w = rng.randint(2, 5)
    t = [(i // w) % (n + 1) for i in range(n)]
elif kind == "sqrt":
    t = [rng.randint(max(0, i // 2 - int(i ** 0.5)), i // 2 + int(i ** 0.5)) if i else 0 for i in range(n)]
    t = [min(x, n) for x in t]
else:
    t = [rng.choice((0, 1, i)) for i in range(n)]
print(n)
print(*t)
