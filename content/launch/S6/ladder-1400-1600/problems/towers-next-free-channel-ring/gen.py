import random
import sys

# Args: seed kind n q (kind: random, few, one, last, fill, back, wrap)
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind, n, q = A[1], A[2], A[3]
print(n, q)
if kind == "random":
    print(*arr(q, 1, n))
elif kind == "few":
    hot = arr(3, 1, n)
    print(*[rng.choice(hot) for _ in range(q)])
elif kind == "one":
    print(*[1] * q)
elif kind == "fill":
    # a block is taken in order, then everyone asks for its first channel
    print(*(list(range(1, q // 2 + 1)) + [1] * (q - q // 2)))
elif kind == "back":
    start = n - q // 2 + 1
    print(*(list(range(n, start - 1, -1)) + [start] * (q - q // 2)))
elif kind == "wrap":
    print(*arr(q, n - n // 10, n))
else:
    print(*[n] * q)
