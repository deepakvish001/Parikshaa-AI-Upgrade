# Modes also: tight = numbers 1..n with two neighbours swapped (no room, -1 -1); ends = the leftmost hook
# carries 10^9; far = two distant stamps swapped (no single change helps).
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
n, kind, mode = A[1], A[2], A[3]
top = max(30, 3 * n)
keys = sorted(rng.sample(range(1, top), n))
if mode == "tight":
    keys = list(range(1, n + 1))
val, left, right = build(keys, kind)
if mode == "one":
    val[rng.randint(1, n)] = rng.randint(1, top)
elif mode == "swap" and n > 1:
    i = rng.randrange(n - 1)
    u, v = val.index(keys[i]), val.index(keys[i + 1])
    val[u], val[v] = val[v], val[u]
elif mode == "many":
    for _ in range(max(2, n // 5)):
        val[rng.randint(1, n)] = rng.randint(1, top)
elif mode == "copy" and n > 1:
    val[rng.randint(1, n)] = val[rng.randint(1, n)]
elif mode == "tight":
    i = rng.randrange(1, n - 2)
    u, v = val.index(keys[i]), val.index(keys[i + 1])
    val[u], val[v] = val[v], val[u]
elif mode == "ends":
    val[val.index(keys[0])] = 10**9
elif mode == "far":
    u, v = val.index(keys[n // 4]), val.index(keys[3 * n // 4])
    val[u], val[v] = val[v], val[u]
show(val, left, right)
