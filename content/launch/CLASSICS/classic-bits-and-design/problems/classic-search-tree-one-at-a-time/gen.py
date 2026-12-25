import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, q, shape, ops = A[0], A[1], A[2], A[3], A[4]
left = [0] * n
right = [0] * n
if shape == "random":
    order = list(range(n))
    rng.shuffle(order)
    root = order[0]
    for k in order[1:]:
        at = root
        while True:
            side = left if k < at else right
            if side[at] == 0:
                side[at] = k + 1
                break
            at = side[at] - 1
elif shape in ("rightpath", "leftpath", "zigzag"):
    lo, hi = 0, n - 1
    at = None
    step = 0
    while lo <= hi:
        low = shape == "rightpath" or (shape == "zigzag" and step % 2 == 0)
        if low:
            k, lo = lo, lo + 1
        else:
            k, hi = hi, hi - 1
        if at is None:
            root = k
        elif k > at:
            right[at] = k + 1
        else:
            left[at] = k + 1
        at = k
        step += 1
else:
    root = None
    todo = [(0, n - 1, -1, left)]
    while todo:
        lo, hi, up, side = todo.pop()
        if lo > hi:
            continue
        mid = (lo + hi) // 2
        if up < 0:
            root = mid
        else:
            side[up] = mid + 1
        todo.append((lo, mid - 1, mid, left))
        todo.append((mid + 1, hi, mid, right))
books = sorted(rng.sample(range(1, 10**6 + 1 if n > 100 else 3 * n + 1), n))
others = [k for k in range(n) if k != root]
rng.shuffle(others)
name = {k: i + 1 for i, k in enumerate([root] + others)}
rows = [None] * n
for k in range(n):
    rows[name[k] - 1] = (books[k], name[left[k] - 1] if left[k] else 0, name[right[k] - 1] if right[k] else 0)
print(n, q)
for row in rows:
    print(*row)
if ops == "mix":
    print(*[rng.choice("nh") for _ in range(q)])
elif ops == "next":
    print(*["n"] * q)
elif ops == "alternate":
    print(*["h" if i % 2 == 0 else "n" for i in range(q)])
else:
    print(*["n" if i < q - 3 else "h" for i in range(q)])
