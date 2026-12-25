import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind = A[3]
n = A[1]
q = A[2]
big = 10**9 if kind in ("max", "min") else 20
if kind == "max":
    start = [10**9] * n
elif kind == "min":
    start = [-10**9] * n
elif kind == "zero":
    start = [0] * n
else:
    start = arr(n, -20, 20)
print(n, q)
print(*start)
for t in range(q):
    op = rng.choice("LAT")
    if kind == "look":
        op = "L"
    if kind == "write":
        op = "A"
    if kind == "move":
        op = "T"
    k = 8 if kind in ("max", "min", "look", "write") else rng.randint(1, 8)
    v = rng.randint(-big, big)
    if kind == "max":
        v = 10**9
    if kind == "min":
        v = -10**9
    if op == "L":
        print("L", k, *[rng.randint(1, n) for _ in range(k)])
    elif op == "A":
        print("A", k, rng.randint(1, n), v)
    else:
        print("T", rng.randint(1, n), rng.randint(1, n), v)
