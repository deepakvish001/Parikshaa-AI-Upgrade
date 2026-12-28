import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, top, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for case in range(t):
    if kind == "rows":
        full = [top // 10, 10]
        shapes = [[full[0], 1], [10], full]
    elif kind == "deep":
        full = [10, 10, 10, top // 1000]
        shapes = [[10, 1, 10, 1], [1, 10, 1, full[3]], [10, 1, 1]]
    else:
        n = rng.randint(1, 4)
        full = [rng.randint(1, top) for _ in range(n)]
        if kind == "cube":
            full = [rng.randint(2, top)] * n
        shapes = []
        for _ in range(3):
            cut = rng.randint(0, n) if kind != "ones" else rng.randint(0, 1)
            p = 0.6 if kind == "ones" else 0.35
            shapes.append([1 if rng.random() < p else s for s in full[cut:]])
        if kind == "left":
            shapes = [full[rng.randint(0, n):] for _ in range(3)]
            if case % 2:
                shapes[case // 2 % 3] = full[:-1] + [1]
    deep = max(len(s) for s in shapes)
    size = 1
    for i in range(1, deep + 1):
        size *= max(s[-i] for s in shapes if len(s) >= i)
    for s in shapes:
        m = 1
        for v in s:
            m *= v
        out.append(" ".join(map(str, [len(s)] + s)))
        out.append(" ".join(str(rng.randint(-1000, 1000) / 100) for _ in range(m)))
    out.append(" ".join(str(rng.randint(-1000, 1000) / 100) for _ in range(size)))
print("\n".join(out))
