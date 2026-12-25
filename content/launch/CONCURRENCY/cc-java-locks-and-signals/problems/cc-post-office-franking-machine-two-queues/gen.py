import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind, k = A[1], A[2], A[3]
if kind == "rk":
    k = rng.randint(1, 5)
print(k, q)
ops = []
if kind == "flood":
    ops = ["S", "O"] + ["O"] * rng.randint(0, 2)
    while len(ops) < q:
        ops += ["S", "D"]
elif kind == "lonely":
    while len(ops) < q:
        ops += ["S"] * 4 + ["D"] * 3 + ["O", "S", "S", "D", "D", "D"]
elif kind == "pile":
    while len(ops) < q:
        ops.append(rng.choice("SSO") if len(ops) < q // 2 else "D")
else:
    p = {"mix": (0.35, 0.3), "speedy": (0.55, 0.1), "slow": (0.1, 0.5), "drain": (0.3, 0.2)}.get(kind, (0.4, 0.25))
    while len(ops) < q:
        r = rng.random()
        ops.append("S" if r < p[0] else "O" if r < p[0] + p[1] else "D")
for op in ops[:q]:
    print(op)
