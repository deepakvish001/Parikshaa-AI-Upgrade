# Anti modes: blocks = long runs with single free lockers, asks at run starts; gaps = every ask is free;
# top = a run ending at 10^9, asks near its start (answer 10^9 + 1).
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
n, q, kind, mode = A[1], A[2], A[3], A[4]
if mode == "solid":
    keys = list(range(1, n + 1))
elif mode == "high":
    keys = list(range(10**9 - n + 1, 10**9 + 1))
elif mode == "top":
    keys = list(range(10**9 - n + 1, 10**9 + 1))
elif mode == "blocks":
    keys = [k for k in range(1, 2 * n) if k % 500][:n]
else:
    keys = sorted(rng.sample(range(1, 2 * n + 2), n))
val, left, right = build(keys, kind)
show(val, left, right)
print(q)
if mode == "blocks":
    print(*[500 * rng.randrange(n // 500) + rng.randint(1, 3) for _ in range(q)])
elif mode == "gaps":
    taken = set(keys)
    free = [k for k in range(1, 2 * n + 3) if k not in taken]
    print(*[rng.choice(free) for _ in range(q)])
elif mode == "top":
    print(*[keys[rng.randrange(5)] for _ in range(q)])
elif mode == "solid":
    print(*[rng.randint(1, max(1, n // 100)) for _ in range(q)])
else:
    print(*[rng.choice(keys) if rng.random() < 0.7 else rng.randint(1, 10**9) for _ in range(q)])
