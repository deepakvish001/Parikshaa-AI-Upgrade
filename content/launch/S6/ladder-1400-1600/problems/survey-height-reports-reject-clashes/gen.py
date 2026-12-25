import random
import sys

# Args: seed kind n q (kind: mixed, reports, chain, deep, far, pairs, clash)
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind, n, q = A[1], A[2], A[3]
print(n, q)
if kind == "chain":
    for i in range(1, n):
        print(1, i, i + 1, rng.randint(-1000000, 1000000))
    for _ in range(q - n + 1):
        print(2, 1, rng.randint(max(1, n - 5), n))
elif kind in ("deep", "far"):
    # "deep" hangs the old leader under each new point; "far" adds the largest step every time
    for i in range(1, n):
        if kind == "deep":
            print(1, i + 1, i, rng.randint(-1000000, 1000000))
        else:
            print(1, i, i + 1, 1000000)
    for _ in range(q - n + 1):
        x, y = rng.randint(1, min(n, 5)), rng.randint(max(1, n - 5), n)
        print(2, *((x, y) if rng.random() < 0.5 else (y, x)))
elif kind == "pairs":
    # groups join two at a time, each join between inner points
    high = arr(n, -500000, 500000)
    done, size = 0, 1
    while size < n:
        for s in range(0, n - size, 2 * size):
            a = rng.randint(s + 1, s + size)
            b = rng.randint(s + size + 1, min(n, s + 2 * size))
            print(1, a, b, high[b - 1] - high[a - 1])
            done += 1
        size *= 2
    for _ in range(q - done):
        print(2, rng.randint(1, n), rng.randint(1, n))
elif kind == "clash":
    # one group first, then reports that are off by one or exactly right
    high = arr(n, -500000, 500000)
    for i in range(2, n + 1):
        a = rng.randint(1, i - 1)
        print(1, a, i, high[i - 1] - high[a - 1])
    for _ in range(q - n + 1):
        a, b = rng.randint(1, n), rng.randint(1, n)
        if rng.random() < 0.7:
            print(1, a, b, max(-1000000, min(1000000, high[b - 1] - high[a - 1] + rng.choice([0, 1, -1]))))
        else:
            print(2, a, b)
else:
    high = arr(n, -10, 10)
    for _ in range(q):
        a, b = rng.randint(1, n), rng.randint(1, n)
        if rng.random() < (0.6 if kind == "mixed" else 0.95):
            wrong = rng.choice([0, 0, 0, 1])
            print(1, a, b, high[b - 1] - high[a - 1] + wrong)
        else:
            print(2, a, b)
