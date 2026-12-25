import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind, n, q = A[1], A[2], A[3]
top = 100000
if kind == "one":
    year = [rng.choice([1, top, 500])] * n
elif kind == "few":
    year = arr(n, 1, 4)
elif kind == "perm":
    year = rng.sample(range(1, max(n, 2) + 1), n)
elif kind == "sorted":
    year = sorted(arr(n, 1, max(2, n // 2)))
elif kind == "zig":
    year = [i // 2 + 1 if i % 2 == 0 else max(2, n // 2 + 2) + i // 2 for i in range(n)]
elif kind == "tops":
    year = arr(n, top - 3, top)
elif kind == "heavy":
    year = [7 if rng.random() < 0.7 else rng.randint(1, 20) for _ in range(n)]
elif kind == "hills":
    year = [min(i, n - 1 - i) + 1 for i in range(n)]
else:
    year = arr(n, 1, top)
print(n, q)
print(*year)
seen = sorted(set(year))
for i in range(q):
    if kind in ("zig", "sorted", "perm", "hills") and n > 100:
        a = rng.randrange(len(seen) // 4 + 1)
        b = rng.randrange(len(seen) * 3 // 4, len(seen))
        x, y = seen[a], seen[b]
    elif rng.random() < 0.5:
        x, y = sorted((rng.choice(seen), rng.choice(seen)))
    elif rng.random() < 0.5:
        x = max(1, min(top, rng.choice(seen) + rng.randint(-2, 2)))
        y = max(x, min(top, x + rng.randint(0, 3)))
    else:
        x, y = rng.choice([(1, top), (1, 1), (top, top), (1, seen[0]), (seen[-1], top), (min(top, seen[0] + 1), top)])
    print(x, y)
