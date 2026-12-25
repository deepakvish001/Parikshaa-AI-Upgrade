import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

g, kind = A[1], A[2]
total = A[3] if len(A) > 3 else 0
R = 10000


def pt(r):
    return (rng.randint(-r, r), rng.randint(-r, r))


def circle(r):
    from math import cos, sin, pi
    a = rng.random() * 2 * pi
    return (int(round(r * cos(a))), int(round(r * sin(a))))


letters = []
if kind == "tiny":
    letters = [[pt(3) for _ in range(rng.randint(1, 4))] for _ in range(g)]
elif kind == "two":
    letters = [[pt(10), pt(10)] for _ in range(g)]
elif kind == "line":
    ux, uy = rng.choice([(1, 0), (0, 1), (1, 1), (2, -3)])
    letters = [[(ux * t, uy * t) for t in (rng.randint(-4, 4) for _ in range(rng.randint(1, 4)))] for _ in range(g)]
elif kind == "opposite":
    for _ in range(g):
        x, y = pt(9)
        letters.append([(x, y), (-x, -y)])
elif kind == "round":
    letters = [[circle(rng.randint(8, 10)) for _ in range(rng.randint(2, 5))] for _ in range(g)]
elif kind == "dup":
    for _ in range(g):
        a, b = pt(5), pt(5)
        letters.append([rng.choice([a, b, a]) for _ in range(rng.randint(1, 5))])
elif kind == "mixed":
    left = total
    while left > 0:
        c = min(left, rng.choice([1, 2, 3, 5, 20, 300]))
        letters.append([pt(R) for _ in range(c)])
        left -= c
elif kind == "pairs":
    letters = [[pt(R), pt(R)] for _ in range(total // 2)]
elif kind == "onehull":
    letters = [[circle(R) for _ in range(total)]]
elif kind == "far":
    letters = [[(R - rng.randint(0, 2), R - rng.randint(0, 2))] for _ in range(total)]
elif kind == "cancel":
    letters = []
    for _ in range(total // 2):
        x, y = circle(R)
        letters.append([(x, y), (-x, -y)])
elif kind == "tens":
    letters = [[circle(rng.randint(R // 2, R)) for _ in range(10)] for _ in range(total // 10)]
else:
    letters = [[(x, rng.choice([-1, 0, 1])) for x in (rng.randint(-R, R) for _ in range(total))]]
print(len(letters))
for moves in letters:
    print(len(moves), *[v for move in moves for v in move])
