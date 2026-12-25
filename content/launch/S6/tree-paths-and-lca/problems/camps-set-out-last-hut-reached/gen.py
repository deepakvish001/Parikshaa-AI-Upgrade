# Args: seed n mode. Modes random, deep, complete, zig, left pick the tree shape; aimed modes:
#   onecamp: a long chain with one camp at the bottom
#   armtie: two long arms, camp at the fork, a tie at the ends
#   opposite: camp at one arm end, the last hut is up and down the other arm
#   halfcamps: half of all huts are camps
#   toptie: complete tree, camp at the top, many huts tie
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


SHAPES = {'onecamp': 'zig', 'armtie': 'fork', 'opposite': 'fork', 'halfcamps': 'random', 'toptie': 'complete'}
if A[2] in SHAPES:
    names = tree(A[1], SHAPES[A[2]])
    n = len(names)
    if A[2] == "onecamp":
        camps = [names[-1]]
    elif A[2] in ("armtie", "toptie"):
        camps = [names[0]]
    elif A[2] == "opposite":
        camps = [names[1::2][-1]]
    else:
        camps = rng.sample(names, n // 2)
    print(len(camps))
    print(*camps)
else:
    names = tree(A[1], A[2])
    n = len(names)
    if A[2] in ("zig", "left", "right"):
        camps = names[n - n // 2:]
    else:
        camps = rng.sample(names, rng.randint(1, max(1, min(n, 4) if n < 100 else 25)))
    print(len(camps))
    print(*camps)
