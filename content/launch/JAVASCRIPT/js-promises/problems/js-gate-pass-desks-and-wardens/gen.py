import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

start, m, kind = A[1], A[2], A[3]
top = 8 if kind != "big" else 1000
print(start, m)
pool = {"calm": ["add", "add", "need"], "harsh": ["need", "deny", "need", "fix"], "deny": ["need", "deny", "add"]}.get(kind, ["add", "need", "fix", "deny"])
for _ in range(m):
    print(rng.choice(pool), rng.randint(0, top), 0 if kind == "plain" else rng.randint(0, 3))
