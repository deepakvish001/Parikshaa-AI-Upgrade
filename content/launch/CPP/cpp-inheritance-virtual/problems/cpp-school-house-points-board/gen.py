import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
lo, hi = {"small": (0, 5), "big": (100, 1000), "mid": (0, 80)}.get(kind, (0, 1000))
start = {"full": (100, 100), "empty": (0, 0)}.get(kind) or (rng.randint(0, 100), rng.randint(0, 100))
print(start[0], start[1], q)
for _ in range(q):
    order = 1 if kind in ("up", "big") else 2 if kind == "down" else rng.randint(1, 2)
    board = 1 if kind == "one" else rng.randint(1, 2)
    print(board, order, rng.randint(lo, hi) if kind != "mix" else rng.randint(0, 80))
