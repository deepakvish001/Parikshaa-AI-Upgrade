import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, size, kind = A[0], A[1], A[2], A[3]


def rows(lines, count, top):
    for _ in range(lines):
        print(" ".join("%.1f" % (rng.randint(-top, top) / 10) for _ in range(count)))


print(t)
for _ in range(t):
    N, C, H, W = rng.randint(1, 2), rng.randint(1, 4), rng.randint(1, size), rng.randint(1, size)
    M, O, s = rng.randint(1, 3), rng.randint(1, 4), rng.randint(1, 3)
    if kind == "keep":
        O, s = C, 1
    if kind == "stride":
        O, s = C, rng.randint(2, 3)
    if kind == "wide":
        N, C, H, W, M, O, s = 2, 32, 28, 33, 48, 32, 1
    if kind == "down":
        N, C, H, W, M, O, s = 2, 24, 35, 34, 48, 64, 2
    if kind == "half":
        N, C, H, W, M, O, s = 4, 32, 21, 22, 40, 32, 2
    print(N, C, H, W, M, O, s)
    for _ in range(N * C * H):
        print(*(rng.randint(-9, 9) for _ in range(W)))
    top = 5 if kind in ("wide", "down", "half") else 20
    rows(M, C, top)
    rows(M, 9 * M, top)
    rows(O, M, top)
    if s != 1 or O != C:
        rows(O, C, top)
