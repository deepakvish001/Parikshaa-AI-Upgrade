import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
adds = 0
for i in range(q):
    r = rng.random()
    if (r < 0.3 or i < (q // 4 if kind == "full" else 2)) and adds < 100 and kind != "empty":
        adds += 1
        print("add", "".join(rng.choice("ab") for _ in range(1 if kind == "same" else rng.randint(1, 6))))
        continue
    ops = {"walk": ["list", "head", "pairs", "ahead"], "turn": ["move", "move", "list", "head"], "shrink": ["drop", "drop", "list", "ahead", "move"]}.get(kind, ["move", "drop", "list", "head", "pairs", "ahead"])
    op = rng.choice(ops)
    if op in ("move", "ahead"):
        print(op, rng.choice([0, 1, 2, 3, rng.randint(0, 1000)]))
    else:
        print(op)
