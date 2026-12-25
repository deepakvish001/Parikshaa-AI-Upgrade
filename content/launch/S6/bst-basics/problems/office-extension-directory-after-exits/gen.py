# Optional fourth arg: tie = even numbers, leavers top-first (both candidates equally near); all = everyone
# leaves top-first (answer -1); gone = numbers asked twice and unknown numbers.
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
n, q, kind = A[1], A[2], A[3]
mode = A[4] if len(A) > 4 else ""
top = max(20, 2 * n)
keys = sorted(rng.sample(range(1, top), n))
if mode == "tie":
    keys = list(range(2, 2 * n + 1, 2))
val, left, right = build(keys, kind)
show(val, left, right)
print(q)
if mode in ("tie", "all"):
    order = [1]
    for u in order:
        order += [c for c in (left[u], right[u]) if c]
    print(*[val[u] for u in order[:q]])
elif mode == "gone":
    some = rng.sample(val[1:], q // 4)
    unknown = [rng.randint(top, 2 * top) for _ in range(q - 2 * len(some))]
    print(*(some + some + unknown))
elif kind == "right":
    print(*([max(val)] * 1 + [rng.choice(val[1:]) for _ in range(q - 1)]))
else:
    print(*[rng.choice(val[1:]) if rng.random() < 0.85 else rng.randint(1, top) for _ in range(q)])
