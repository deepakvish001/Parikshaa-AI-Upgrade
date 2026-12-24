import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, m, top, mode = A[1], A[2], A[3], A[4]
if mode == "alt":
    m = 2
    need = [top] * m
    books = [1 + i % 2 for i in range(n)]
elif mode == "one":
    need = [top] * m
    books = [1] * n
elif mode == "nest":
    m = 2
    need = [3, 2]
    books = []
    while len(books) < n:
        d = rng.randint(1, 4)
        books += [1] * 2 + [2] * 2 * d + [1]
    books = books[:n]
else:
    need = arr(m, 2, top)
    books = []
    while len(books) < n:
        books += [rng.randint(1, m)] * rng.randint(1, 3)
    books = books[:n]
print(n, m)
print(*need)
print(*books)
