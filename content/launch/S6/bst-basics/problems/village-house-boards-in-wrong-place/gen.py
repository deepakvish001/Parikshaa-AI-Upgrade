# spoil may also be: far = the whole left side of the top is above the top (parents still agree);
# same = every number equals 10^9; widen = both houses under the top carry wrong extreme numbers.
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
n, kind, spoil = A[1], A[2], A[3]
val, left, right = build(sorted(rng.sample(range(1, max(20, 3 * n)), n)), kind)
if spoil == "far":
    todo = [left[1]]
    while todo:
        u = todo.pop()
        val[u] += 4 * n
        todo += [c for c in (left[u], right[u]) if c]
elif spoil == "same":
    val = [0] + [10**9] * n
elif spoil == "widen":
    val[left[1]] = 10**9
    val[right[1]] = 1
else:
    for _ in range(n * spoil // 100):
        val[rng.randint(1, n)] = rng.randint(1, max(20, 3 * n))
show(val, left, right)
