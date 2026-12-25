import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
S = 10**8
B = 2 * S
small = kind.startswith("s_")
towers = []
if kind in ("s_random", "random"):
    c = 6 if small else S
    for _ in range(n):
        x, y = rng.randint(-c, c), rng.randint(-c, c)
        towers.append((x, y, rng.randint(0, 9 if small else B)))
elif kind in ("s_near", "near", "one_liar", "same"):
    c = 4 if small else 4 * 10**7
    X, Y = rng.randint(-c, c), rng.randint(-c, c)
    for _ in range(n):
        x, y = rng.randint(-c, c), rng.randint(-c, c)
        slack = rng.randint(0, 3 if small else 10**5)
        towers.append((x, y, abs(x - X) + abs(y - Y) + slack))
    if kind == "one_liar":
        i = rng.randrange(n)
        towers[i] = (rng.choice((-c, c)), rng.choice((-c, c)), 0)
    if kind == "same":
        towers = [towers[0]] * n
elif kind == "s_two_liars":
    towers = [(0, 0, 3)] * (n - 2) + [(5, 5, 1), (-5, -5, 1)]
    rng.shuffle(towers)
elif kind == "huge":
    towers = [(rng.randint(-3, 3), rng.randint(-3, 3), B - rng.randint(0, 5)) for _ in range(n)]
elif kind == "huge_corner":
    towers = [(S - rng.randint(0, 2), S - rng.randint(0, 2), B) for _ in range(n)]
elif kind == "huge_low":
    towers = [(-S + rng.randint(0, 2), -S + rng.randint(0, 2), B - i % 2) for i in range(n)]
elif kind == "far":
    towers = [(S if i % 2 else -S, S if i % 3 else -S, rng.randint(0, 100)) for i in range(n)]
elif kind == "points":
    towers = [(-7, -3, 0)] * (n - 1) + [(9, 9, 2)]
    rng.shuffle(towers)
print(len(towers))
for t in towers:
    print(*t)
