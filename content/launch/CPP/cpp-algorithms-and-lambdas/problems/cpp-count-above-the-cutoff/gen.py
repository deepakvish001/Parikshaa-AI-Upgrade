import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
r = 1000 if kind == "wide" else 3
print(n, q, rng.randint(-r, r))
print(*[rng.randint(-r, r) for _ in range(n)])
made = 0
ops = []
for i in range(q):
    if i == q - 1:
        if made == 0:
            ops[-1:] = ["M"]
            made = 1
        ops.append("A 1")
        break
    t = rng.choice("BMA" if kind != "few" else "BBMAAA")
    if t == "A" and made:
        ops.append("A %d" % (rng.randint(1, made)))
    elif t == "M" and (kind != "few" or made < 1):
        ops.append("M")
        made += 1
    else:
        ops.append("B %d" % rng.randint(-r, r))
made = ops.count("M")
print("\n".join(ops))
