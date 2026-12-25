import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

p, kind = A[1], A[2]
if kind == "one_row":
    pool = [(5, s) for s in "ABCDEF"]
elif kind == "few_rows":
    pool = [(r, s) for r in range(1, p // 6 + 3) for s in "ABCDEF"]
else:
    pool = [(r, s) for r in rng.sample(range(1, 100001), p // 6 + 1) for s in "ABCDEF"]
p = min(p, len(pool))
if kind == "window_last":
    order = {s: i for i, s in enumerate("CDBEAF")}
    picked = sorted(pool[:p], key=lambda x: order[x[1]])
elif kind == "window_first":
    order = {s: i for i, s in enumerate("AFBECD")}
    picked = sorted(pool[:p], key=lambda x: order[x[1]])
elif kind == "left":
    left = [x for x in pool if x[1] in "ABC"]
    p = min(p, len(left))
    picked = rng.sample(left, p)
else:
    picked = rng.sample(pool, p)
print(len(picked))
for r, s in picked:
    print(r, s)
