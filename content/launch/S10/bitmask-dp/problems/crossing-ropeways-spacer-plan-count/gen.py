import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, kind = A[1], A[2]
big = 10**9
p = rng.randint(0, 20)
c = [arr(n, 0, 30) for _ in range(n)]
if kind == "equal":
    v = rng.randint(0, 5)
    p = 0
    c = [[v] * n for _ in range(n)]
elif kind == "ties":
    p = rng.randint(0, 2)
    c = [arr(n, 0, 2) for _ in range(n)]
elif kind == "forbid":
    c = [[x if rng.random() < 0.55 else -1 for x in row] for row in c]
elif kind == "dead":
    j = rng.randrange(n)
    for row in c:
        row[j] = -1
elif kind == "narrow":
    c = [[-1] * n for _ in range(n)]
    hidden = perm(n)
    for i in range(n):
        c[i][hidden[i] - 1] = rng.randint(0, 9)
        c[i][rng.randrange(n)] = rng.randint(0, 9)
elif kind == "huge":
    p = rng.randint(big // 2, big)
    c = [arr(n, big // 2, big) for _ in range(n)]
elif kind == "reverse":
    p = rng.randint(1, 5)
    c = [[0 if i + j == n - 1 else rng.randint(n * 3, n * 8) for j in range(n)] for i in range(n)]
elif kind == "bigspacer":
    p = big
    c = [arr(n, 0, big) for _ in range(n)]
    for row in c:
        for j in range(n):
            if rng.random() < 0.3:
                row[j] = -1
elif kind == "symmetric":
    p = 2
    c = [[2 * abs(i - j) for j in range(n)] for i in range(n)]
elif kind == "twoblocks":
    p = 1
    c = [[0 if (i < n // 2) == (j < n // 2) else -1 for j in range(n)] for i in range(n)]
print(n, p)
for row in c:
    print(*row)
