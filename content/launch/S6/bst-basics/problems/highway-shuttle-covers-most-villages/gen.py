# Anti modes: tie = equally spaced villages (every full stretch ties, the first wins); last = the best
# stretch is the final 50 villages, ends exactly d apart.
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
top = max(30, 4 * n) if mode != "wide" else 10**9
keys = sorted(rng.sample(range(1, top), n))
if mode == "tie":
    keys = list(range(10**9 - 7 * n, 10**9, 7))
elif mode == "last":
    keys = list(range(1, 10 * (n - 50), 10))
    keys += list(range(10**6, 10**6 + 50))
val, left, right = build(keys, kind)
show(val, left, right)
if mode == "tie":
    print(7 * 100)
elif mode == "last":
    print(49)
elif mode == "zero":
    print(0)
elif mode == "all":
    print(10**9)
elif mode == "wide":
    print(rng.randint(10**7, 5 * 10**8))
else:
    print(rng.randint(1, max(2, top // 4)))
