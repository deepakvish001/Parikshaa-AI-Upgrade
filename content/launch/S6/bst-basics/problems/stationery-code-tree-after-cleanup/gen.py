# Kind zig = one chain that turns left and right. Modes: one = only the deepest code of a right chain stays;
# band = a narrow middle range.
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
        elif kind == "zig":
            m = lo if (hi - lo) % 2 else hi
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
n, kind, mode = A[1], A[2], A[3]
top = max(30, 3 * n)
keys = sorted(rng.sample(range(1, top), n))
val, left, right = build(keys, kind)
show(val, left, right)
if mode == "all":
    print(1, 10**9)
elif mode == "none":
    print(top + 1, top + 5)
elif mode == "one":
    print(keys[-1], keys[-1])
elif mode == "band":
    print(keys[n // 2], keys[n // 2 + 100])
else:
    a, b = sorted((rng.randint(1, top), rng.randint(1, top)))
    if mode == "keys":
        a, b = sorted((rng.choice(keys), rng.choice(keys)))
    print(a, b)
