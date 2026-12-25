import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
print(n, q)
print(*[rng.randint(1, 1000 if kind != "one" else 1) for _ in range(n)])
ops = []
made = 0
if kind == "hot":
    ops.append("1 1")
    made = 1
    while len(ops) < q:
        ops.append("2 1" if rng.random() < 0.02 else "3 1")
elif kind == "many":
    while len(ops) < q:
        if made + n <= 40000 and len(ops) < 40:
            ops.append("4 1 %d" % n)
            made += n
        elif rng.random() < 0.2:
            ops.append("2 %d" % rng.randint(1, n))
        else:
            ops.append("3 %d" % rng.randint(1, made))
else:
    while len(ops) < q:
        t = rng.choice([1, 2, 3, 3, 4])
        if t == 3 and made:
            ops.append("3 %d" % rng.randint(1, made if kind != "few" else min(2, made)))
        elif t == 2:
            ops.append("2 %d" % rng.randint(1, n))
        elif t == 4 and made + n <= 40000 and (kind != "big" or made < 30000):
            a = rng.randint(1, n)
            b = rng.randint(a, n if kind != "big" else min(n, a + 3))
            ops.append("4 %d %d" % (a, b))
            made += b - a + 1
        elif made < 40000:
            ops.append("1 %d" % rng.randint(1, n))
            made += 1
    if not any(o.startswith("3 ") for o in ops):
        ops[-1] = "3 1" if made else "1 1"
        if not made:
            ops[-2:] = ["1 1", "3 1"]
print("\n".join(ops))
