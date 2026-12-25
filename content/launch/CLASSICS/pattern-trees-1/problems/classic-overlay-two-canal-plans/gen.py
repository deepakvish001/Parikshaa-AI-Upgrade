import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]

def tree(k, shape):
    left, right = [0] * k, [0] * k
    free = [(0, 0), (0, 1)]
    for v in range(1, k):
        if shape == "complete":
            p, side = (v - 1) // 2, (v - 1) % 2
        elif shape == "leftpath":
            p, side = v - 1, 0
        elif shape == "rightpath":
            p, side = v - 1, 1
        elif shape == "zig":
            p, side = v - 1, v % 2
        else:
            if shape == "deep":
                i = rng.randrange(max(0, len(free) - 3), len(free))
            else:
                i = rng.randrange(len(free))
            free[i], free[-1] = free[-1], free[i]
            p, side = free.pop()
        (left if side == 0 else right)[p] = v
        free.append((v, 0))
        free.append((v, 1))
    return left, right

def show(k, shape, pick):
    print(k)
    if k == 0:
        return
    left, right = tree(k, shape)
    rest = list(range(2, k + 1))
    rng.shuffle(rest)
    name = [1] + rest
    rows = [None] * k
    for v in range(k):
        l = name[left[v]] if left[v] else 0
        r = name[right[v]] if right[v] else 0
        rows[name[v] - 1] = f"{pick()} {l} {r}"
    print("\n".join(rows))

def wide():
    return rng.randint(-1000, 1000)

def small():
    return rng.randint(-3, 3)

def zeros():
    return rng.choice([0, 0, 0, 1])

def top():
    return 1000

def bottom():
    return -1000

if kind == "random":
    show(n, "random", small)
    show(m, "random", small)
elif kind == "zeros":
    show(n, "random", zeros)
    show(m, "complete", zeros)
elif kind == "complete":
    show(n, "complete", small)
    show(m, "complete", small)
elif kind == "cross":
    show(n, "leftpath", small)
    show(m, "rightpath", small)
elif kind == "deep":
    show(n, "deep", wide)
    show(m, "deep", wide)
elif kind == "mixed":
    show(n, "deep", small)
    show(m, "complete", small)
elif kind == "samepath":
    show(n, "leftpath", top)
    show(m, "leftpath", top)
elif kind == "samezig":
    show(n, "zig", bottom)
    show(m, "zig", bottom)
elif kind == "bigcomplete":
    show(n, "complete", wide)
    show(m, "complete", wide)
else:
    show(n, "random", wide)
    show(m, "random", wide)
