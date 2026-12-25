import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

r, c, q, top, kind = A[1], A[2], A[3], A[4], A[5]
honey = [[rng.randint(-top, top) for _ in range(c)] for _ in range(r)]


def sign(f):
    for i in range(r):
        for j in range(c):
            x = rng.randint(max(1, top // 2), top)
            honey[i][j] = x if f(i, j) else -x


if kind == "gain":
    honey = [[rng.randint(1, top) for _ in range(c)] for _ in range(r)]
elif kind == "loss":
    honey = [[-rng.randint(1, top) for _ in range(c)] for _ in range(r)]
elif kind == "few":
    honey = [[rng.choice([-1, 1, 1]) for _ in range(c)] for _ in range(r)]
elif kind == "snake":
    sign(lambda i, j: i % 2 == 0 or j == (c - 1 if i % 4 == 1 else 0))
elif kind == "comb":
    sign(lambda i, j: j % 2 == 0 or i == r - 1)
elif kind == "cup":
    # two long arms that meet only in the last row
    sign(lambda i, j: j in (0, c - 1) or i == r - 1)
elif kind == "cap":
    sign(lambda i, j: j in (0, c - 1) or i == 0)
elif kind == "board":
    sign(lambda i, j: (i + j) % 2 == 0)
elif kind == "flat":
    honey = [[top] * c for _ in range(r)]
elif kind == "deep":
    honey = [[-top] * c for _ in range(r)]
elif kind == "islands":
    sign(lambda i, j: i % 5 < 3)
elif kind == "maze":
    # many good boxes and some that nobody wants: the walk must turn often
    sign(lambda i, j: rng.random() < 0.72)
    honey = [[3 * x if x < 0 else x for x in row] for row in honey]
elif kind == "spiral":
    # one good path that winds around itself; the seed turns it over (6 columns)
    turn, side = A[0] % 2, A[0] // 2 % 2

    def on_spiral(i, j):
        i, j = r - 1 - i if turn else i, 5 - j if side else j
        return i == 0 or j == 5 or j == 0 and i < r - 1 or (i, j) == (r - 2, 1) or j in (2, 3) and 2 <= i < r - 1 + j % 2

    sign(on_spiral)
    honey = [[3 * x if x < 0 else x for x in row] for row in honey]
elif kind == "waves":
    # one long good path that goes up and down between bad columns
    sign(lambda i, j: j % 2 == 0 or i % 8 == (0 if j % 4 == 1 else 7))
    honey = [[3 * x if x < 0 else x for x in row] for row in honey]
print(r, c, q)
for row in honey:
    print(*row)
for t in range(q):
    a, b = (t // c % r, t % c) if t < r * c and q >= r * c else (rng.randint(0, r - 1), rng.randint(0, c - 1))
    way = rng.randint(0, 3)
    x = [rng.randint(-top, top), -top, top, honey[a][b] - rng.randint(0, 2)][way]
    print(a, b, max(-10**9, x))
