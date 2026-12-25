# Args: seed n mode. Modes random, deep, complete, zig, left pick the tree shape; aimed modes:
#   twoclose: two sisters deep in one arm, one at the end of the other
#   arms: one sister at the top of the fork, two at the arm ends
#   samehouse: two sisters live in the same house
#   shuffled: three houses along a chain in any order
#   deepthree: complete tree, three deepest houses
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


SHAPES = {'twoclose': 'fork', 'arms': 'fork', 'samehouse': 'fork', 'shuffled': 'zig', 'deepthree': 'complete'}
if A[2] in SHAPES:
    names = tree(A[1], SHAPES[A[2]])
    n = len(names)
    left, right = names[1::2], names[2::2]
    if A[2] == "twoclose":
        three = [left[-1], left[-2], right[-1]]
    elif A[2] == "arms":
        three = [left[-1], names[0], right[-1]]
    elif A[2] == "samehouse":
        three = [left[-1], right[-1], left[-1]]
    elif A[2] == "shuffled":
        three = [names[n // 5], names[n // 2], names[-1]]
    else:
        three = [names[-1], names[-2], names[n // 2]]
    rng.shuffle(three)
    print(*three)
else:
    names = tree(A[1], A[2])
    if A[2] in ("zig", "left", "right"):
        print(names[-1], names[len(names) // 2], names[-2 if len(names) > 1 else -1])
    else:
        print(*[rng.choice(names) for _ in range(3)])
