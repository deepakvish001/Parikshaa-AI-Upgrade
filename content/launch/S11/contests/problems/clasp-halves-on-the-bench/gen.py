import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
def side():
    return 1 if rng.random() < 0.5 else -1
if kind == "random":
    a = [rng.randrange(1, max(2, n // 6 + 1)) * side() for _ in range(n)]
elif kind == "one":
    a = [side() for _ in range(n)]
elif kind == "two":
    a = [rng.choice([1, 2]) * side() for _ in range(n)]
elif kind == "nomatch":
    a = [(i % max(1, n // 2) + 1) * (1 if i % max(1, n // 2) % 2 else -1) for i in range(n)]
elif kind == "split":
    h = [rng.randrange(1, max(2, n // 4)) for _ in range(n // 2)]
    a = h + [-x for x in h[::-1]] + [n] * (n - 2 * len(h))
elif kind == "large":
    a = [rng.randrange(max(1, n - 3), n + 1) * side() for _ in range(n)]
else:
    a = [rng.randrange(1, n + 1) * side() for _ in range(n)]
print(n, q)
print(*a)
for i in range(q):
    if kind == "split" and i % 2 == 0:
        l = rng.randrange(1, max(2, n // 3))
        r = n + 1 - l
        l, r = min(l, r), max(l, r)
    elif kind == "wide" or (kind == "one" and n > 1000):
        l = rng.randrange(1, max(2, n // 20))
        r = n - rng.randrange(0, max(1, n // 20))
    else:
        l = rng.randrange(1, n + 1)
        r = rng.randrange(1, n + 1)
        l, r = min(l, r), max(l, r)
    print(l, r)
