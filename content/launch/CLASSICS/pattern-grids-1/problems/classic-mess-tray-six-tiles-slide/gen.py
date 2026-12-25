import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

want = A[1]
near = ((1, 3), (0, 2, 4), (1, 5), (0, 4), (1, 3, 5), (2, 4))
depth = {"123450": 0}
order = ["123450"]
for tray in order:
    z = tray.index("0")
    for y in near[z]:
        cells = list(tray)
        cells[z], cells[y] = cells[y], cells[z]
        after = "".join(cells)
        if after not in depth:
            depth[after] = depth[tray] + 1
            order.append(after)
if want >= 0:
    pool = sorted(s for s in depth if depth[s] == want)
else:
    pool = [""]
    for _ in range(6):
        pool = [s + c for s in pool for c in "012345" if c not in s]
    pool = [s for s in pool if s not in depth]
pick = rng.choice(pool)
print(*pick[:3])
print(*pick[3:])
