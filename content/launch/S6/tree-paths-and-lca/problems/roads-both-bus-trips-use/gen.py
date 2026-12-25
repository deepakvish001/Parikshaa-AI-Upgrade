# Args: seed n mode. Modes random, deep, complete, zig, left pick the tree shape; aimed modes:
#   touch: two trips that share only one stand
#   apart: two far apart trips deep down one chain
#   reversed: the same long trip the other way round
#   overlap: trips through the fork that share a middle part
#   nested: a short trip inside a long one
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


SHAPES = {'touch': 'fork', 'apart': 'zig', 'reversed': 'fork', 'overlap': 'fork', 'nested': 'zig'}
if A[2] in SHAPES:
    names = tree(A[1], SHAPES[A[2]])
    n = len(names)
    left, right = names[1::2], names[2::2]
    d = len(right)
    if A[2] == "touch":
        four = [left[-1], left[d // 2], right[-1], left[d // 2]]
    elif A[2] == "apart":
        four = [names[-1], names[-100], names[-200], names[-300]]
    elif A[2] == "reversed":
        four = [left[-1], right[-1], right[-1], left[-1]]
    elif A[2] == "overlap":
        four = [left[-1], right[d // 2], left[d // 3], right[-1]]
    else:
        four = [names[0], names[-1], names[2 * n // 3], names[n // 3]]
    print(*four)
else:
    names = tree(A[1], A[2])
    n = len(names)
    if A[2] in ("zig", "left", "right"):
        print(names[0], names[-1], names[n // 3], names[-2 if n > 1 else -1])
    else:
        print(*[rng.choice(names) for _ in range(4)])
