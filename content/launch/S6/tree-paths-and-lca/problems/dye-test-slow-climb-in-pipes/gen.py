# Args: seed n mode. Modes random, deep, complete, zig, left pick the tree shape; aimed modes:
#   armend: two long arms, start at one end with u = 1000
#   fromtop: start at the pump of a long chain, u = 1000 never counts
#   balance: the slow climb is about as long as the way down
#   middle: start half way, u = 2
#   leaf: complete tree, start at a deepest joint
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

def tree(n, kind):
    vals = rng.sample(range(1, max(9, 3 * n) + 1), n)
    kids = [[-1, -1] for _ in range(n)]
    if kind in ("left", "right", "zig"):
        for i in range(n - 1):
            side = 0 if kind == "left" else 1 if kind == "right" else rng.randrange(2)
            kids[i][side] = i + 1
    elif kind == "fork":
        for i in range(1, n):
            if i <= 2:
                kids[0][i - 1] = i
            else:
                kids[i - 2][rng.randrange(2)] = i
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


SHAPES = {'armend': 'fork', 'fromtop': 'zig', 'balance': 'zig', 'middle': 'left', 'leaf': 'complete'}
if A[2] in SHAPES:
    names = tree(A[1], SHAPES[A[2]])
    n = len(names)
    s, u = {
        "armend": (names[1::2][-1], 1000),
        "fromtop": (names[0], 1000),
        "balance": (names[n // 11], 10),
        "middle": (names[n // 2], 2),
        "leaf": (names[-1], 999),
    }[A[2]]
    print(s, u)
else:
    names = tree(A[1], A[2])
    s = names[-1] if A[2] in ("zig", "left", "right") else rng.choice(names)
    print(s, rng.choice([1, 2, 3, 7, 1000]))
