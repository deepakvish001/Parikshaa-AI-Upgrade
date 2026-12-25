import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, kind = A[1], A[2]
label = perm(n)
kid = [[-1, -1] for _ in range(n)]
if kind in ("left", "right", "zig", "mixed"):
    for i in range(1, n):
        if kind == "left":
            s = 0
        elif kind == "right":
            s = 1
        elif kind == "zig":
            s = i % 2
        else:
            s = rng.randint(0, 1)
        kid[i - 1][s] = i
elif kind == "full":
    for i in range(1, n):
        kid[(i - 1) // 2][(i - 1) % 2] = i
else:
    free = [(0, 0), (0, 1)]
    for i in range(1, n):
        if kind == "deep":
            j = rng.randrange(max(0, len(free) - 3), len(free))
        else:
            j = rng.randrange(len(free))
        free[j], free[-1] = free[-1], free[j]
        p, s = free.pop()
        kid[p][s] = i
        free.append((i, 0))
        free.append((i, 1))
saved = []
stack = [(0, 0)]
while stack:
    x, d = stack.pop()
    saved.append(label[x])
    first, second = kid[x][d % 2], kid[x][1 - d % 2]
    if second >= 0:
        stack.append((second, d + 1))
    if first >= 0:
        stack.append((first, d + 1))
side = []
stack, x = [], 0
while stack or x >= 0:
    while x >= 0:
        stack.append(x)
        x = kid[x][0]
    x = stack.pop()
    side.append(label[x])
    x = kid[x][1]
print(n)
print(*saved)
print(*side)
