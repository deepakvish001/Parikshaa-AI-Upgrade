import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


a, b, m, k, kind = A[1], A[2], A[3], A[4], A[5]
if kind == "regular":
    d = m // a
    b = a
    games = []
    for _ in range(d):
        p = perm(a)
        games += [(i + 1, p[i]) for i in range(a)]
    rng.shuffle(games)
elif kind == "layers":
    # regular again, but listed person by person: the first free day is a bad guess
    d = m // a
    b = a
    names = perm(a)
    games = [(i + 1, names[(i + s * (1 + i % 2)) % a]) for i in range(a) for s in range(d)]
elif kind == "hub":
    games = [(1, rng.randint(1, b)) if rng.random() < 0.4 else (rng.randint(1, a), rng.randint(1, b)) for _ in range(m)]
elif kind == "same":
    games = [(rng.randint(1, a), rng.randint(1, b))] * m
elif kind == "stars":
    # half of the players of each club carry all the games of the other club
    games = []
    for i in range(m):
        if i % 2:
            games.append((rng.randint(1, max(1, a // 8)), rng.randint(1, b)))
        else:
            games.append((rng.randint(1, a), rng.randint(1, max(1, b // 8))))
elif kind == "tidy":
    # few busy days first, then small games: the days come out uneven
    games = [(i % a + 1, (i + i // a) % b + 1) for i in range(m)]
else:
    games = [(rng.randint(1, a), rng.randint(1, b)) for _ in range(m)]
m = len(games)
k = k or rng.randint(1, min(a, b, 4))
print(a, b, m, k)
for x, y in games:
    print(x, y)
