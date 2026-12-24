import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, span = A[1], A[2]
print(q)
for k in range(q):
    op = rng.choice(["add", "add", "cancel", "ask", "ask"])
    if k == q - 1:
        op = "ask"
    t = rng.randrange(span) if span < 86400 else rng.randrange(86400)
    print(op, t)
