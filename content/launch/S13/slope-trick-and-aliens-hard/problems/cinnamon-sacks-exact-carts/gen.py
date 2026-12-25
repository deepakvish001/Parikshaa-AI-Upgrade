import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, least, total, kind = A[1], A[2], A[3], A[4], A[5]
w = [0] * n
if kind == "rand":
    for _ in range(total):
        w[rng.randrange(n)] += 1
elif kind == "zero":
    pass
elif kind == "equal":
    w = [total // n] * n
elif kind == "small":
    top = max(1, total * 2 // n)
    w = [rng.randint(0, top) for _ in range(n)]
    while sum(w) > total:
        w = [x * 3 // 4 for x in w]
elif kind == "spikes":
    for _ in range(max(2, n // 9)):
        w[rng.randrange(n)] += total // max(2, n // 9)
elif kind == "twins":
    parts = max(1, n // 7)
    for j in range(parts):
        at = min(n - 2, j * 7 + rng.randint(0, 4)) if n > 1 else 0
        w[at] += total // (2 * parts)
        w[min(n - 1, at + 1)] += total // (2 * parts)
elif kind == "ends":
    w[0] += total // 2
    w[-1] += total // 2
elif kind == "last":
    w[-1] = total
elif kind == "blocks":
    big = total // n
    w = [big if i // max(1, n // 8) % 2 else 0 for i in range(n)]
elif kind == "slope":
    w = [2 * total * i // (n * n) for i in range(n)]
elif kind == "alt":
    w = [2 * (total // n) if i % 2 else 0 for i in range(n)]
elif kind == "ones":
    w = [1 if i < total else 0 for i in range(n)]
    rng.shuffle(w)
print(n, k, least)
print(*w)
