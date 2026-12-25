import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
m = 5 if q <= 40 else 10**6
ops = []
made = 0
for i in range(q):
    r = rng.random()
    if kind == "adds" and i < q * 2 // 3:
        ops.append("add %d" % (10**6 if q > 40 else rng.randint(0, m)))
        continue
    if kind == "adds":
        r = rng.uniform(0.6, 1.0)
    if made == 0 and (r >= 0.6 or i >= q - 2):
        ops.append("make %d" % (0 if kind == "adds" else rng.randint(0, m)))
        made += 1
    elif r < 0.35:
        ops.append("add %d" % rng.randint(0, m))
    elif r < 0.45:
        g = 0 if kind == "nograce" else rng.randint(0, m // 2 if kind != "high" else m)
        ops.append("grace %d" % g)
    elif r < 0.7:
        low = 0 if kind == "adds" else rng.choice([2, 3]) if kind == "same" else rng.randint(0, m)
        ops.append("make %d" % low)
        made += 1
    else:
        j = made if kind == "fresh" else rng.randint(1, made)
        ops.append("run %d" % j)
if not any(o.startswith("run") for o in ops):
    ops[-1] = "run 1" if made else "make 0"
    if not made:
        ops[-2:] = ["make 0", "run 1"]
print(len(ops))
print("\n".join(ops))
