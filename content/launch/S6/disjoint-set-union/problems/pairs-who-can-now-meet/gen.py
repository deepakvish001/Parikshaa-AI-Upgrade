import random
import sys

# Other kinds: "deep" is a long path without union by size, then notices at its far end.
# "again" keeps naming students of one club. "halves" merges two very large clubs.
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
if kind in ("deep", "again", "halves"):
    order = rng.sample(range(1, n + 1), n)
    c = []
    if kind == "deep":
        # a long path without union by size, then notices at its far end
        top = min(n, m // 2)
        c = [(i + 1, i) for i in range(1, top)]
        c += [(1, 1)] * (m - len(c))
    elif kind == "again":
        # one club, then notices between students who are already in it
        k = min(n, m // 3)
        c = [(order[0], order[i]) for i in range(1, k)]
        c += [(order[rng.randrange(1, k)], order[rng.randrange(1, k)]) for _ in range(m - len(c))]
    else:
        # two clubs of almost half the college each, merged late through non leaders
        k = min(n // 2, (m - 20) // 2)
        c = [(order[0], order[i]) for i in range(1, k)]
        c += [(order[k], order[k + i]) for i in range(1, k)]
        c.append((order[k - 1], order[2 * k - 1]))
        c += [(order[rng.randrange(2 * k)], order[rng.randrange(2 * k)]) for _ in range(m - len(c))]
    print(n, m)
    for e in c:
        print(*e)
    sys.exit()

print(n, m)
p = list(range(1, n + 1))
rng.shuffle(p)
for i in range(m):
    if kind == "big" and i + 1 < n:
        print(p[rng.randint(0, i)], p[i + 1])
    else:
        print(rng.randint(1, n), rng.randint(1, n))
