import random
import sys

# Args: seed n kind. kind: random, complete, deep, zig, left, right, arms (two long arms from the top),
# fork (two branches below a stem, the longest path misses the top), broom (a bush under a stem), comb.
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

def tree(n, kind):
    vals = rng.sample(range(1, max(9, 3 * n) + 1), n)
    kids = [[-1, -1] for _ in range(n)]
    if kind in ("left", "right", "zig"):
        for i in range(n - 1):
            side = 0 if kind == "left" else 1 if kind == "right" else rng.randrange(2)
            kids[i][side] = i + 1
    elif kind in ("arms", "fork", "broom", "comb"):
        def put(u, v, side=None):
            if side is None:
                side = rng.randrange(2)
                if kids[u][side] != -1:
                    side = 1 - side
            kids[u][side] = v
        if kind == "arms":
            a = n * 2 // 3
            for i in range(1, n):
                if i == 1:
                    put(0, i, 0)
                elif i == a + 1:
                    put(0, i, 1)
                else:
                    put(i - 1, i)
        elif kind == "fork":
            stem = n // 3
            split = stem + (n - stem) * 3 // 5
            for i in range(1, n):
                if i == stem or i == split:
                    put(stem - 1, i, 0 if i == stem else 1)
                else:
                    put(i - 1, i)
        elif kind == "broom":
            stem = n // 2
            free = [(stem - 1, 0), (stem - 1, 1)]
            for i in range(1, n):
                if i < stem:
                    put(i - 1, i)
                else:
                    u, side = free.pop(rng.randrange(len(free)))
                    kids[u][side] = i
                    free += [(i, 0), (i, 1)]
        else:
            # spine 0..half-1, tooth half+i hangs on spine node i
            half = (n + 1) // 2
            for i in range(1, half):
                put(i - 1, i, 0)
            for i in range(half, n):
                put(i - half, i, 1)
    else:
        free = [(0, 0), (0, 1)]
        for i in range(1, n):
            if kind == "complete":
                j = 0
            elif kind == "deep":
                j = rng.randrange(max(0, len(free) - 3), len(free))
            else:
                j = rng.randrange(len(free))
            u, side = free.pop(j)
            kids[u][side] = i
            free += [(i, 0), (i, 1)]
    out, order = [vals[0]], [0]
    for u in order:
        for c in kids[u]:
            out.append(-1 if c == -1 else vals[c])
            if c != -1:
                order.append(c)
    while out[-1] == -1:
        out.pop()
    print(len(out))
    print(*out)
    return [vals[u] for u in order]


names = tree(A[1], A[2])
n = len(names)
q = n if n >= 100 else rng.randint(1, 6)
print(q)
print(*[rng.choice(names) for _ in range(q)])
