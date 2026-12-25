import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, m, kind = A[1], A[2], A[3], A[4]
lines = [str(n)]
for i in range(n):
    w = rng.choice(["add", "less", "cap", "double"])
    if kind == "addonly": w = "add"
    if kind == "order": w = ["add", "cap", "less", "double"][i % 4]
    k = 0 if w == "double" else rng.randint(0, 1000 if kind == "big" else 20)
    if w == "double" and m > 20: w, k = "add", 5
    lines.append(f"{w} {k}")
lines.append(str(q))
for _ in range(q):
    c = rng.randint(0, m) if kind != "full" else m
    idx = [rng.randint(1, n) for _ in range(c)]
    lines.append(" ".join(map(str, [rng.randint(0, 1000), c] + idx)))
print("\n".join(lines))
