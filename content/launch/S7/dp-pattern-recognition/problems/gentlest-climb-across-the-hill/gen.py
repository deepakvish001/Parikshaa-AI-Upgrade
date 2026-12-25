# Args: seed, sizes..., [mode]. Modes for anti tests: snake, descent, bait, checker, column
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

if len(A) > 4:
    r, c, hi, mode = A[1], A[2], A[3], A[4]
    if mode == "snake":
        # a cheap winding road that also goes left and up, which is not allowed
        h = [[hi] * c for _ in range(r)]
        for i in range(r):
            if i % 4 == 0 or i % 4 == 2:
                h[i] = [0] * c
            elif i % 4 == 1:
                h[i][c - 1] = 0
            else:
                h[i][0] = 0
        for i in range(r):
            for j in range(c):
                if h[i][j]:
                    h[i][j] = rng.randint(hi // 2, hi)
    elif mode == "descent":
        top = 10**6
        h = [[max(0, top - (i + j) * 1000 - rng.randint(0, 999) * 5) for j in range(c)] for i in range(r)]
    elif mode == "bait":
        # low squares lead the greedy walker into ground that must be climbed again and again
        h = [[rng.randint(1000, 1010) for _ in range(c)] for _ in range(r)]
        for i in range(r):
            for j in range(c):
                if (i + j) % 2 == 1 and rng.random() < 0.6:
                    h[i][j] = rng.randint(0, 5)
    elif mode == "checker":
        h = [[hi if (i + j) % 2 else 0 for j in range(c)] for i in range(r)]
    else:
        h = [[hi * ((i + j) % 2) for j in range(c)] for i in range(r)]
    print(r, c)
    for row in h:
        print(*row)
    sys.exit()


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


r, c, hi = A[1], A[2], A[3]
print(r, c)
for _ in range(r):
    print(*arr(c, 0, hi))
