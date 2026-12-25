import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, k = A[1], A[2], A[3]
if kind == "path":
    par = list(range(1, n))
elif kind == "star":
    par = [1] * (n - 1)
elif kind == "two":
    par = [1 if i < 4 else i - 2 for i in range(2, n + 1)]
elif kind == "comb":
    par = [max(1, i - 2) if i % 2 else max(1, i - 1) for i in range(2, n + 1)]
elif kind == "binary":
    par = [i // 2 for i in range(2, n + 1)]
elif kind == "bush":
    par = [rng.randint(1, min(i - 1, 8)) for i in range(2, n + 1)]
else:
    par = [rng.randint(1, i - 1) for i in range(2, n + 1)]
if k == 0:
    mark = list(range(1, n + 1))
    rng.shuffle(mark)
elif k < 0:
    mark = [(i // 2) + 1 for i in range(n)]
    if kind != "two":
        rng.shuffle(mark)
else:
    mark = [rng.randint(1, k) for _ in range(n)]
print(n)
print(*mark)
if n > 1:
    print(*par)
