import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, kind = A[1], A[2], A[3]
cells = ["."] * (n + 1)
if kind == "random":
    for i in range(1, n):
        if rng.random() < 0.35:
            cells[i] = "#"
elif kind == "wet":
    for i in range(1, n):
        if rng.random() < 0.85:
            cells[i] = "#"
elif kind == "allwet":
    for i in range(1, n):
        cells[i] = "#"
elif kind == "comb":
    for i in range(1, n):
        if i % (k + 1) == 0:
            cells[i] = "#"
elif kind == "edge":
    for i in range(max(1, n - k - 1), n):
        cells[i] = "#"
    if n - k >= 1:
        cells[n - k] = "."
elif kind == "far":
    for i in range(1, n):
        cells[i] = "."
    for i in range(max(1, n - k), n):
        cells[i] = "#"
print(n, k)
print("".join(cells))
