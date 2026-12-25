# Args: seed n mode. Modes random, deep, complete, zig, left pick the tree shape; aimed modes:
#   atturn: two long arms, the robot is exactly at the turning joint
#   pastturn: it has turned and is going down the other arm
#   downonly: a is the top of a long chain
#   arrived: t is far larger than the way
#   beforeturn: one joint short of the turn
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


SHAPES = {'atturn': 'fork', 'pastturn': 'fork', 'downonly': 'zig', 'arrived': 'fork', 'beforeturn': 'fork'}
if A[2] in SHAPES:
    names = tree(A[1], SHAPES[A[2]])
    n = len(names)
    left, right = names[1::2], names[2::2]
    d = len(left)
    if A[2] == "downonly":
        print(names[0], names[-1], n // 3)
    else:
        t = {"atturn": d, "pastturn": d + d // 2, "arrived": 100000, "beforeturn": d - 1}[A[2]]
        print(left[-1], right[-1], t)
else:
    names = tree(A[1], A[2])
    n = len(names)
    if A[2] in ("zig", "left", "right"):
        print(names[-1], names[n // 2], rng.randint(0, n // 2))
    else:
        print(rng.choice(names), rng.choice(names), rng.randint(0, 6 if n < 100 else 30))
