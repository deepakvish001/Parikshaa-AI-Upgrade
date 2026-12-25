import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: seed q mode. mode 0: mixed; 1: mixed with fewer serves; 2: only urgent patients;
# 3: blocks of joins, then serves with urgent patients between them (the halves must be
# rebalanced after a serve); 4: the queue keeps running empty; 5: one long line,
# then urgent patients and serves in turn.
q, mode = A[1], A[2]
print(q)
ops = []
for i in range(q):
    r = rng.randrange(100)
    if mode == 3:
        j = i % 1000
        if j < 300:
            ops.append("J %d" % rng.randint(1, 999))
        elif j % 4 == 0:
            ops.append("U %d" % rng.randint(1, 999))
        else:
            ops.append("S")
    elif mode == 4:
        if r < 20:
            ops.append("J %d" % rng.randint(1, 999))
        elif r < 40:
            ops.append("U %d" % rng.randint(1, 999))
        else:
            ops.append("S")
    elif mode == 5:
        if i < q // 3:
            ops.append("J %d" % (999 - i % 999))
        else:
            ops.append("U %d" % (999 - i % 999) if i % 3 == 0 else "S")
    if mode > 2:
        continue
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
