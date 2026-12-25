# Args: seed n mode. Modes random, deep, complete, zig, left pick the tree shape; aimed modes:
#   overtop: from one long arm up over the junction and down the other
#   shortk: s half way down a chain, stations below are as near
#   toofar: k is larger than any way, answer -1
#   manyends: complete tree, many stations at the far distance
#   fromroot: s is the junction, nothing is reached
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


SHAPES = {'overtop': 'fork', 'shortk': 'zig', 'toofar': 'fork', 'manyends': 'complete', 'fromroot': 'zig'}
if A[2] in SHAPES:
    names = tree(A[1], SHAPES[A[2]])
    n = len(names)
    left = names[1::2]
    d = len(left)
    if A[2] == "overtop":
        print(left[-1], d + d // 2)
    elif A[2] == "shortk":
        print(names[n // 2], n // 4)
    elif A[2] == "toofar":
        print(left[-1], 10000)
    elif A[2] == "manyends":
        print(names[-1], 2 * (n.bit_length() - 1))
    else:
        print(names[0], n // 2)
else:
    names = tree(A[1], A[2])
    n = len(names)
    if A[2] in ("zig", "left", "right"):
        print(names[-1], rng.randint(max(1, n // 3), max(1, n - 1)))
    else:
        print(rng.choice(names[n // 3:]), rng.randint(1, 4 if n < 100 else 12))
