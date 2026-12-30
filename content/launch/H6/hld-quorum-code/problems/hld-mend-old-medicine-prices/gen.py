import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, r, nodes, spread, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out, live, k = [], {}, 0
while len(out) < n:
    p = rng.random()
    if not live or (p < 0.12 and len(live) < (12 if kind == "many" else 3)):
        k += 1
        order = list(range(1, nodes + 1))
        rng.shuffle(order)
        live[f"p{k}"] = (order, rng.randint(1, 1000 - spread), rng.randint(1, 4000))
        out.append(f"start p{k}")
        continue
    name = rng.choice(sorted(live))
    order, base, cost = live[name]
    if not order or rng.random() < (0.12 if kind == "short" else 0.03):
        del live[name]
        out.append(f"close {name}")
        continue
    v = rng.randint(0, spread)
    if kind == "rising":
        v = min(spread, max(0, (nodes - len(order)) * spread // nodes + rng.randint(-1, 1)))
    out.append(f"reply {name} {order.pop()} {base + v} {cost + (v * 37) % 101}")
print(len(out) + 1)
print(r)
print("\n".join(out))
