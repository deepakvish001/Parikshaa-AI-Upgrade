import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
pool = ["a", "b"] if kind == "same" else ["red", "blue", "green", "maths", "quiet", "lab"]
for _ in range(q):
    how = {"ok": "ok", "value": "value", "key": "key"}.get(kind) or rng.choice(["ok", "value", "key"])
    m = 5 if kind == "deep" else 0 if kind == "none" else rng.randint(0, 2 if kind == "small" else 5)
    if kind in ("ok", "value", "key"):
        m = rng.randint(1, 5)
    print(how, m, *[rng.choice(pool) for _ in range(m)])
