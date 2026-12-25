import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])
# Args: seed n q top wide [mode]. Modes: exact (total cut equals every margin), huge (every offer
# covers all with the top cut), points (offers on one item), last (only the last item is a loss).


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, top, wide = A[1], A[2], A[3], A[4]
if len(A) > 5:
    mode = A[5]
    print(n, q)
    if mode == "exact":
        print(*[q * top] * n)
        for _ in range(q):
            print(1, n, top)
    elif mode == "huge":
        print(*arr(n, top - 1000, top))
        for _ in range(q):
            print(1, n, top)
    elif mode == "points":
        where = [rng.randint(1, n) for _ in range(q - 2)] + [1, n]
        print(*arr(n, 1, 3))
        for x in where:
            print(x, x, rng.randint(1, 3))
    else:
        print(*([q] * (n - 1) + [q - 1]))
        for _ in range(q):
            print(rng.randint(1, n), n, 1)
    sys.exit()

print(n, q)
print(*arr(n, 1, top))
for _ in range(q):
    if wide:
        l, r = rng.randint(1, 3), n - rng.randint(0, 2)
    else:
        l = rng.randint(1, n)
        r = rng.randint(l, n)
    print(l, r, rng.randint(1, max(1, top // 2)))
