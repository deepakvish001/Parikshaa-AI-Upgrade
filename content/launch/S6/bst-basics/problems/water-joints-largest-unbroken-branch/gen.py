# gaps may be "tie" (with n = 16383, balanced: many largest branches, smallest node wins). spoil may be
# "cousin" (numbers stay unbroken but the order rule fails deep down).
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

def build(keys, kind):
    n = len(keys)
    val, left, right = [0] * (n + 1), [0] * (n + 1), [0] * (n + 1)
    label = list(range(2, n + 1))
    rng.shuffle(label)
    label = [1] + label
    todo = [(0, n - 1, 0, None)]
    made = 0
    while todo:
        lo, hi, above, side = todo.pop()
        if lo > hi:
            continue
        if kind == "balanced":
            m = (lo + hi) // 2
        elif kind == "right":
            m = lo
        elif kind == "left":
            m = hi
        elif kind == "deep" and rng.random() < 0.95:
            m = rng.choice((lo, hi))
        else:
            m = rng.randint(lo, hi)
        node = label[made]
        made += 1
        val[node] = keys[m]
        if above:
            side[above] = node
        todo.append((m + 1, hi, node, right))
        todo.append((lo, m - 1, node, left))
    return val, left, right


def show(val, left, right):
    print(len(val) - 1)
    for i in range(1, len(val)):
        print(val[i], left[i], right[i])
n, kind, spoil, gaps = A[1], A[2], A[3], A[4]
keys, at = [], rng.randint(1, 1000)
for i in range(n):
    if gaps == "tie":
        # balanced tree of 2^14 - 1 joints: holes around the top joints leave 8 equal branches
        at += 2 if i % 2048 in (0, 2047) else 1
    else:
        at += 2 if rng.randrange(100) < gaps else 1
    keys.append(at)
val, left, right = build(keys, kind)
if spoil == "cousin":
    # in every block of 64 numbers swap two nearby ones: the set stays unbroken
    where = {val[u]: u for u in range(1, n + 1)}
    for i in range(0, n - 64, 64):
        u, v = where[keys[i]], where[keys[i + 4]]
        val[u], val[v] = val[v], val[u]
else:
    for _ in range(n * spoil // 100):
        u, v = rng.randint(1, n), rng.randint(1, n)
        val[u], val[v] = val[v], val[u]
show(val, left, right)
