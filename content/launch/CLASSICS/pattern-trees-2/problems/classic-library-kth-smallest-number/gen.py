import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
ops = []
if kind in ("mix", "adds", "dels"):
    signs = {"mix": "++-?", "adds": "++++?", "dels": "+--?"}[kind]
    for i in range(q - 1):
        s = rng.choice(signs)
        ops.append((s, rng.randint(1, 6)))
elif kind == "ends":
    for i in range(q - 1):
        s = rng.choice("++-??")
        ops.append((s, rng.choice([1, 2, 99999, 100000]) if s != "?" else rng.choice([1, 2, 3, 4, 100000])))
elif kind == "wide":
    live = []
    for i in range(q - 1):
        s = rng.choice("+++-??")
        if s == "+":
            x = rng.randint(1, 100000)
            live.append(x)
        elif s == "-":
            x = rng.choice(live) if live and rng.random() < 0.8 else rng.randint(1, 100000)
        else:
            x = rng.randint(1, max(1, len(live) // 2))
        ops.append((s, x))
elif kind == "churn":
    for i in range(q - 1):
        ops.append(("+-?"[i % 3], 1 + (i // 6) % 5 if i % 3 < 2 else rng.randint(1, 2)))
elif kind == "top":
    for i in range(1000):
        ops.append(("+", 100000 - i))
    while len(ops) < q - 1:
        ops.append(("?", rng.randint(1, 3)))
elif kind == "half":
    up = list(range(1, q // 2 + 1))
    ops = [("+", x) for x in up]
    while len(ops) < q - 1:
        ops.append(("?", rng.randint(q // 3, q // 2)))
else:
    down = list(range(100000, 100000 - q // 3, -1))
    ops = [("+", x) for x in down]
    ops += [("-", x) for x in down[::2]]
    while len(ops) < q - 1:
        ops.append(("?", rng.randint(1, q // 6 + 5)))
ops = ops[:q - 1]
ops.append(("?", 1))
print(len(ops))
for s, x in ops:
    print(s, x)
