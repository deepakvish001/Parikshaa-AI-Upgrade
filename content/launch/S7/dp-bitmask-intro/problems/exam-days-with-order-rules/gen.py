import random
import sys

# Modes (Args: seed mode):
#   zeros: all scores 0 with a few rules, answer 0 not -1
#   cycle: one rule circle through all 17 papers, answer -1
#   reverse: a full chain, scores reward the opposite order
#   greedy: many rules and each paper has one very good day
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


if isinstance(A[1], str):
    mode, n = A[1], 17
    order = perm(n)
    score = [[rng.randint(0, 1000) for _ in range(n)] for _ in range(n)]
    pairs = []
    if mode == "zeros":
        score = [[0] * n for _ in range(n)]
        pairs = [(order[i], order[i + 1]) for i in range(0, n - 1, 2)]
    elif mode == "cycle":
        pairs = [(order[i], order[(i + 1) % n]) for i in range(n)]
    elif mode == "reverse":
        pairs = [(order[i], order[i + 1]) for i in range(n - 1)]
        for i, p in enumerate(order):
            score[p - 1][n - 1 - i] += 1000000 - 1000
    else:
        for _ in range(30):
            i, j = sorted(rng.sample(range(n), 2))
            pairs.append((order[i], order[j]))
        days = perm(n)
        for p in range(n):
            score[p][days[p] - 1] = rng.randint(900000, 1000000)
    rng.shuffle(pairs)
    print(n, len(pairs))
    for row in score:
        print(*row)
    for a, b in pairs:
        print(a, b)
    sys.exit()

n, m, top = A[1], A[2], A[3]
order = perm(n)
base = min(order)
pairs = []
for _ in range(m if n > 1 else 0):
    i, j = sorted(rng.sample(range(n), 2))
    pairs.append((order[i] - base + 1, order[j] - base + 1))
if len(A) > 4 and pairs:
    a, b = pairs[0]
    pairs[-1] = (b, a)
print(n, len(pairs))
for _ in range(n):
    print(*[rng.randint(0, top) for _ in range(n)])
for a, b in pairs:
    print(a, b)
