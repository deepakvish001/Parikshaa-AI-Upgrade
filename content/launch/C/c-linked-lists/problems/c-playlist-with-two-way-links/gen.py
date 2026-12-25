import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
if kind == "mix":
    q = rng.randint(1, q)
live = []
used = 0
ops = []
for i in range(q):
    r = rng.random()
    if kind in ("build", "moves", "drops") and i < q // 2:
        r = 0.0
    elif kind == "moves":
        r = 0.75
    elif kind == "drops":
        r = 0.5 if r < 0.95 else 0.99
    if r >= 0.92:
        ops.append("P")
    elif r < 0.4 or not live:
        used += 1
        y = rng.choice(live) if live and rng.random() < 0.75 else 0
        if kind == "build" and live:
            y = live[-1]
        ops.append(f"A {used} {y}")
        live.append(used)
    elif r < 0.62:
        k = rng.randrange(len(live))
        live[k], live[-1] = live[-1], live[k]
        ops.append(f"D {live.pop()}")
    else:
        x = rng.choice(live)
        t = rng.random()
        y = 0 if t < 0.2 else x if t < 0.3 else rng.choice(live)
        ops.append(f"M {x} {y}")
print(len(ops))
print("\n".join(ops))
