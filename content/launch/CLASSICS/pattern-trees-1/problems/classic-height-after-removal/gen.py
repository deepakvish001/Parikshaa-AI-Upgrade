import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind, ask = A[1], A[2], A[3], A[4]
def tree(n, kind):
    # left and right child of 1..n, node 1 is the root, the other numbers are shuffled
    L, R = [0] * n, [0] * n
    def put(p, s, c):
        (L if s == 0 else R)[p] = c
    if kind in ("path", "left", "right", "zigzag"):
        for i in range(1, n):
            s = {"path": rng.randrange(2), "left": 0, "right": 1, "zigzag": i & 1}[kind]
            put(i - 1, s, i)
    elif kind == "complete":
        for i in range(1, n):
            put((i - 1) // 2, (i - 1) & 1, i)
    elif kind in ("comb", "hook"):
        # a long spine with a leaf at every step
        spine, i = 0, 1
        side = 0 if kind == "comb" else 1
        while i < n:
            put(spine, side, i)
            nxt = i
            i += 1
            if i < n:
                put(spine, 1 - side, i)
                i += 1
            spine = nxt
    elif kind == "twin":
        # two long chains under the root
        ends = [0, 0]
        for i in range(1, n):
            k = 0 if i <= (n - 1) // 2 else 1
            if ends[k] == 0:
                put(0, k, i)
            else:
                put(ends[k], 1 - k if rng.randrange(4) == 0 else k, i)
            ends[k] = i
    elif kind == "uneven":
        # one long chain and one short one
        short = max(1, min(n // 10, 3 + rng.randrange(4)))
        end = 0
        for i in range(1, n):
            if i == short + 1:
                end = 0
            s = 1 if i <= short else 0
            if end != 0:
                s = rng.randrange(2)
            put(end, s, i)
            end = i
    elif kind == "broom":
        half = n // 2
        for i in range(1, n):
            if i <= half:
                put(i - 1, rng.randrange(2), i)
            else:
                j = i - half
                put(half + (j - 1) // 2, (j - 1) & 1, i)
    else:
        slots = [(0, 0), (0, 1)]
        for i in range(1, n):
            if kind == "deep":
                j = rng.randrange(max(0, len(slots) - 3), len(slots))
            else:
                j = rng.randrange(len(slots))
            slots[j], slots[-1] = slots[-1], slots[j]
            p, s = slots.pop()
            put(p, s, i)
            slots.append((i, 0))
            slots.append((i, 1))
    name = list(range(2, n + 1))
    rng.shuffle(name)
    name = [1] + name
    a, b = [0] * (n + 1), [0] * (n + 1)
    for v in range(n):
        a[name[v]] = name[L[v]] if L[v] else 0
        b[name[v]] = name[R[v]] if R[v] else 0
    return a, b
a, b = tree(n, kind)
depth = [0] * (n + 1)
order = [1]
for v in order:
    for c in (a[v], b[v]):
        if c:
            depth[c] = depth[v] + 1
            order.append(c)
if ask == "all":
    qs = list(range(2, n + 1))
    rng.shuffle(qs)
    qs = qs[:q]
elif ask == "deep":
    pool = order[max(1, n - max(2, n // 8)):]
    qs = [rng.choice(pool) for _ in range(q)]
elif ask == "high":
    pool = order[1:max(3, n // 8)]
    qs = [rng.choice(pool) for _ in range(q)]
else:
    qs = [rng.randint(2, n) for _ in range(q)]
print(n, len(qs))
for v in range(1, n + 1):
    print(a[v], b[v])
print(*qs)
