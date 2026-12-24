import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, mode = A[1], A[2]
print(q)
ops = []
for i in range(q):
    r = rng.randrange(100)
    if mode == 2:
        ops.append("U %d" % rng.randint(1, 999) if i < q - 1 else "S")
        continue
    if r < 30 + 10 * mode:
        ops.append("J %d" % rng.randint(1, 50))
    elif r < 70 + 10 * mode:
        ops.append("U %d" % rng.randint(1, 50))
    else:
        ops.append("S")
ops[-1] = "S"
print("\n".join(ops))
