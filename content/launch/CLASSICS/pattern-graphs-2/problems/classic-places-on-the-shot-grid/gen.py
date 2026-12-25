import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

k, r, c, kind = A[1], A[2], A[3], A[4]


def hidden(count, order):
    out = []
    for _ in range(count if k > 1 else 0):
        i, j = sorted(rng.sample(range(k), 2))
        out.append((order[i], order[j]))
    return out


def line():
    o = list(range(1, k + 1))
    rng.shuffle(o)
    return o


p, q = line(), line()
above, left = hidden(r, p), hidden(c, q)
if kind == "wild" and k > 1:
    above = [tuple(rng.sample(range(1, k + 1), 2)) for _ in range(r)]
    left = [tuple(rng.sample(range(1, k + 1), 2)) for _ in range(c)]
elif kind == "chain":
    above = [(p[i], p[i + 1]) for i in range(k - 1)] + hidden(max(0, r - k + 1), p)
    left = [(q[i], q[i + 1]) for i in range(k - 1)] + hidden(max(0, c - k + 1), q)
    rng.shuffle(above)
    rng.shuffle(left)
elif kind in ("rowloop", "colloop", "shortloop") and k > 1:
    order, rules = (p, above) if kind == "rowloop" else (q, left)
    size = min(k, 3) if kind == "shortloop" else k
    start = rng.randrange(k - size + 1)
    part = order[start:start + size]
    rules.extend((part[i], part[(i + 1) % size]) for i in range(size))
    rng.shuffle(rules)
elif kind == "fans" and k > 3:
    above = [(p[0], x) for x in p[1:]] + [(x, p[-1]) for x in p[1:-1]]
    left = [(q[0], x) for x in q[1:]]
elif kind == "copies" and k > 1:
    above = [(p[0], p[1])] * r
    left = [(q[1], q[0])] * c
print(k, len(above), len(left))
for a, b in above + left:
    print(a, b)
