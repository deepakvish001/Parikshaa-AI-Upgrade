import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, w, kind, top = A[1], A[2], A[3], A[4], A[5]
value = [[rng.randint(-top, top) for _ in range(m)] for _ in range(n)]


def sign(f):
    for i in range(n):
        for j in range(m):
            x = rng.randint(max(1, top // 2), top)
            value[i][j] = x if f(i, j) else -x


if kind == "loss":
    value = [[-rng.randint(1, top) for _ in range(m)] for _ in range(n)]
elif kind == "gain":
    value = [[rng.randint(1, top) for _ in range(m)] for _ in range(n)]
elif kind == "ring":
    # rings of flowers around thorns: a closed ring is not allowed
    sign(lambda i, j: min(i, j, n - 1 - i, m - 1 - j) % 2 == 0)
elif kind == "comb":
    sign(lambda i, j: i == 0 or j % 2 == 0)
elif kind == "cup":
    sign(lambda i, j: i == n - 1 or j % 2 == 0)
elif kind == "snake":
    sign(lambda i, j: i % 2 == 0 or j == (m - 1 if i % 4 == 1 else 0))
elif kind == "spiral":
    path, i, j, a, b = set(), 0, 0, 0, 1
    ok = lambda x, y: 0 <= x < n and 0 <= y < m and (x, y) not in path
    path.add((0, 0))
    turns = 0
    while turns < 2:
        if ok(i + a, j + b) and not (0 <= i + 2 * a < n and 0 <= j + 2 * b < m and (i + 2 * a, j + 2 * b) in path):
            i, j = i + a, j + b
            path.add((i, j))
            turns = 0
        else:
            a, b = b, -a
            turns += 1
    sign(lambda i, j: (i, j) in path)
elif kind == "board":
    sign(lambda i, j: (i + j) % 2 == 0)
elif kind == "islands":
    # two rich parts far from each other with a poor part between
    sign(lambda i, j: i < n // 3 or i >= n - n // 3)
elif kind == "blocks":
    # two by two blocks that touch only at corners
    sign(lambda i, j: (i // 2 + j // 2) % 2 == 0)
print(n, m, w)
for row in value:
    print(*row)
