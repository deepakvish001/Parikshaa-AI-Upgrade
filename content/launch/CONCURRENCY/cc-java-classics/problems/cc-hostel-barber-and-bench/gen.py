import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

k, q, kind = A[1], A[2], A[3]
ids = rng.sample(range(1, 1001), q)
chair, bench, used = None, 0, 0
ev = []
for i in range(q):
    pd = {"mix": 40, "rush": 12, "calm": 60, "waves": 10 if (i // 8) % 2 == 0 else 80}[kind]
    if chair is not None and rng.randint(1, 100) <= pd:
        ev.append("D")
        if bench:
            bench -= 1
        else:
            chair = None
    else:
        ev.append("C %d" % ids[used])
        used += 1
        if chair is None:
            chair = 1
        elif bench < k:
            bench += 1
print(k, q)
print("\n".join(ev))
