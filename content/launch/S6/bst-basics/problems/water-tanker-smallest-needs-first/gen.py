# Modes also: short = one drum less than a full prefix of needs; zero = no water.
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
n, kind, mode, high = A[1], A[2], A[3], A[4]
val, left, right = build(sorted(rng.sample(range(1, max(high, n + 2)), n)), kind)
show(val, left, right)
total = sum(val)
order = sorted(val[1:])
if mode == "all":
    print(total + rng.randint(0, 5))
elif mode == "exact":
    print(sum(order[:rng.randint(1, n)]))
elif mode == "short":
    print(sum(order[:rng.randint(n // 2, n)]) - 1)
elif mode == "zero":
    print(0)
else:
    print(rng.randint(0, total))
