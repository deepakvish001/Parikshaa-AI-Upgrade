import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
cmds = []
open_now = 0
for i in range(q):
    pool = ["open", "safe", "put", "put", "close", "alarm"]
    if kind == "calm":
        pool = ["open", "put", "put", "close"]
    if kind == "safes":
        pool = ["safe", "safe", "put", "alarm", "close", "open"]
    c = rng.choice(pool)
    if kind == "deep":
        c = "open" if i < q // 2 else "put"
    if kind == "deepalarm":
        c = "safe" if i == 0 else "open" if i < q // 2 else "put" if i < q - 1 else "alarm"
    if kind == "heavy":
        c = "open" if i < 3 else "put"
    if c == "close" and open_now == 0:
        c = "put"
    if c in ("open", "safe"):
        open_now += 1
        cmds.append("%s b%d" % (c, i % 1000))
    elif c == "put":
        cmds.append("put %d" % (1000000000 if kind == "heavy" else rng.randint(1, 9)))
    else:
        if c == "close":
            open_now -= 1
        cmds.append(c)
print(q)
print("\n".join(cmds))
