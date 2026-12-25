import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


# Args: seed halls n h | seed crown n h | seed clique n h | seed teams n h  (or: seed n percent h top)
if isinstance(A[1], str):
    mode = A[1]
    n, h = A[2], A[3]
    pairs = []
    length = [rng.randint(1, 1000000) for _ in range(n)]
    if mode == "crown":  # odd and even papers clash, except with their own partner
        pairs = [(a, b) for a in range(1, n + 1, 2) for b in range(2, n + 1, 2) if b != a + 1]
        length = [1000000 - (i // 2) * 1000 for i in range(n)]
    elif mode == "clique":  # every two papers clash: one paper a day
        pairs = [(a, b) for a in range(1, n + 1) for b in range(a + 1, n + 1)]
        length = [1000000] * n
    elif mode == "teams":  # three groups, papers of one group clash
        pairs = [(a, b) for a in range(1, n + 1) for b in range(a + 1, n + 1) if a % 3 == b % 3]
    print(n, len(pairs), h)
    print(*length)
    for a, b in pairs:
        print(a, b)
    sys.exit(0)

n, percent, h, top = A[1], A[2], A[3], A[4]
pairs = [(a, b) for a in range(1, n + 1) for b in range(a + 1, n + 1) if rng.randrange(100) < percent]
print(n, len(pairs), min(h, n))
print(*arr(n, 1, top))
for a, b in pairs:
    print(a, b)
