import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "small":
    seats = arr(n, 1, 9)
elif kind == "two":
    seats = [rng.choice((3, 7)) for _ in range(n)]
elif kind == "equal":
    seats = [rng.randint(1, 10**6)] * n
elif kind == "big":
    seats = arr(n, 900000, 10**6)
elif kind == "one":
    seats = [1] * (n - 1) + [max(1, min(10**6, n - 1 + rng.randint(-2, 2)))]
    rng.shuffle(seats)
elif kind == "half":
    half = arr(n // 2, 1, 6)
    seats = half + half[:]
    if n % 2:
        seats.append(rng.randint(1, 2))
    rng.shuffle(seats)
else:
    seats = arr(n, 1, 10**6)
print(n)
print(*seats)
