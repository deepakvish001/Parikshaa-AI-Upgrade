import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, m, kind = A[1], A[2], A[3]
pool = ["i%d" % i for i in range(1, 2 * m + 1)]
print(t)
for _ in range(t):
    a = m if kind == "full" else rng.randint(1, m)
    stock = rng.sample(pool, a)
    rest = [p for p in pool if p not in stock]
    if kind == "quiet":
        come = []
    elif kind == "new":
        come = rng.sample(rest, rng.randint(1, min(m, len(rest))))
    elif kind == "same":
        come = list(stock)
    else:
        come = rng.sample(pool, m if kind == "full" else rng.randint(0, m))
    total = {x: 0 for x in stock}
    lines = []
    for names in (stock, come):
        for x in names:
            q = rng.choice([0, 1000]) if kind == "ends" else rng.randint(0, 1000)
            total[x] = total.get(x, 0) + q
            lines.append("%s %d" % (x, q))
    items = list(total)
    if kind == "same":
        sell = list(stock)
    elif kind == "nosale":
        sell = []
    else:
        sell = rng.sample(items, len(items) if kind in ("full", "clear") else rng.randint(0, len(items)))
    for x in sell:
        lines.append("%s %d" % (x, total[x] if kind == "clear" else rng.randint(0, total[x])))
    print(a, len(come), len(sell))
    for row in lines:
        print(row)
