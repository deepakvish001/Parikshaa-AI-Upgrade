import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, span, reach = A[1], A[2], A[3], A[4]
g = []
if kind == "random":
    for _ in range(n):
        g.append((rng.randint(-span, span), rng.randint(-span, span), rng.randint(0, reach)))
elif kind == "close":
    for _ in range(n):
        g.append((rng.randint(-span, span), rng.randint(-span, span), reach - rng.randint(0, min(span, reach))))
elif kind == "same":
    g = [(span, -span, reach)] * n
elif kind == "corner":
    cx = rng.choice([-span, span])
    cy = cx
    for _ in range(n):
        g.append((cx, cy, reach - rng.randint(0, 3)))
elif kind == "far":
    for i in range(n):
        g.append((rng.randint(-span, span), rng.randint(-span, span), rng.randint(0, 1)))
elif kind == "three":
    base = [(-span, 0, reach), (span, -span, reach), (0, span, reach)]
    g = [base[i % 3] for i in range(n)]
else:
    for _ in range(n):
        dx = rng.randint(-span, span)
        dy = rng.randint(-span, span)
        g.append((dx, dy, max(abs(dx), abs(dy), abs(dx + dy)) + rng.randint(0, reach)))
print(n)
for a, b, c in g:
    print(a, b, c)
