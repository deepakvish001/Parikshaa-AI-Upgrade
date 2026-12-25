import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
acts = ["Lend", "Return", "Reserve", "Report", "Find"]
w = {"calm": [5, 5, 3, 0, 1], "lost": [2, 2, 1, 6, 2], "wait": [4, 3, 6, 1, 1]}.get(kind, [1, 1, 1, 1, 1])
print(n, q)
for _ in range(q):
    print(rng.randint(1, 1 if kind == "one" else n), rng.choices(acts, weights=w)[0])
