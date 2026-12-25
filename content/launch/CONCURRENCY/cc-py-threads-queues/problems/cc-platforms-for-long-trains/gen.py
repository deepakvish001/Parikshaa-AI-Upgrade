import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

k, q, kind = A[1], A[2], A[3]
print(k, q)
n = 0
pa = {"mix": 45, "rush": 70, "tries": 20, "split": 45, "big": 45, "one": 45}[kind]
pt = {"mix": 15, "rush": 5, "tries": 40, "split": 3, "big": 15, "one": 20}[kind]
for _ in range(q):
    r = rng.randint(1, 100)
    if kind == "one":
        w = 1
    elif kind == "big":
        w = rng.randint(max(1, k - 1), k)
    elif kind == "split":
        w = rng.choice([1, 1, max(1, k // 2 + 1)])
    else:
        w = rng.randint(1, k)
    if r <= pa:
        n += 1
        print("a", w)
    elif r <= pa + pt:
        n += 1
        print("t", w)
    else:
        print("d", rng.randint(max(1, n - 2 * k), max(1, n)) if rng.randint(1, 3) == 1 else rng.randint(1, max(1, n)))
