import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
n = A[2]
hi = 10**6
if kind == "distinct":
    v = rng.sample(range(-hi, hi + 1), n)
elif kind == "few":
    v = [rng.randint(-3, 3) for _ in range(n)]
elif kind == "dense":
    v = [rng.randint(-n, n) // 1 for _ in range(n)]
elif kind == "pairs":
    base = rng.sample(range(-hi, hi), n // 2 + 1)
    v = (base * 2)[:n] if n > 1 else base[:n]
    v = [x for x in base for _ in range(2)][:n]
elif kind == "blocks":
    v = []
    x = -hi
    while len(v) < n:
        x += rng.randint(1, 5)
        v += [x] * rng.choice([1, 1, 2, 3, 4])
    v = v[:n]
elif kind == "equal":
    v = [rng.randint(-hi, hi)] * n
elif kind == "ends":
    v = rng.sample(range(-hi + 5, hi - 5), max(0, n - 4)) + [-hi, -hi, hi, hi]
    v = v[:n] if n < 4 else v
else:
    v = [-hi] + [0] * max(0, n - 2) + [hi]
    v = v[:n]
v.sort()
print(n)
print(" ".join(map(str, v)))
