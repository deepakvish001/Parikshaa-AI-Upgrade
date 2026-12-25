import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, k, kind = A[1], A[2], A[3], A[4]
if kind == "good":
    s = "0" * n
elif kind == "bad":
    s = "1" * n
elif kind == "alt":
    s = ("10" * n)[:n]
elif kind == "blocks":
    out = []
    size = 0
    while size < n:
        run = max(1, m + rng.choice([-1, 0, 1, 1, m]))
        out.append("1" * run + "0" * rng.randint(1, 3))
        size += len(out[-1])
    s = "".join(out)[:n]
else:
    p = {"sparse": 0.15, "half": 0.5, "dense": 0.85}[kind]
    s = "".join("1" if rng.random() < p else "0" for _ in range(n))
print(m, k)
print(s)
