import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
print(n, q)
if kind == "big":
    print(*[rng.randint(1, 1000) for _ in range(n)])
    cmds = ["cut 100000"] + ["cut %d" % rng.randint(0, 5) for _ in range(q - 1)]
else:
    top = 5 if n < 100 else 1000
    print(*[rng.randint(1, top) for _ in range(n)])
    cmds = []
    for _ in range(q):
        r = rng.randint(1, 100)
        k = rng.randint(0, max(1, n // 3 if n < 100 else 100))
        if kind == "cut" or (kind == "mix" and r <= 50):
            cmds.append("cut %d" % k)
        elif kind == "zero" and r <= 70:
            cmds.append("cut %d" % rng.randint(0, 1))
        elif r <= 90:
            cmds.append("seek %d" % rng.randint(1, top))
        elif r <= 92 or n < 100:
            cmds.append("rest")
        else:
            cmds.append("cut %d" % k)
print("\n".join(cmds))
