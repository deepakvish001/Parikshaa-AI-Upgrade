import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, k, top, kind = A[1], A[2], A[3], A[4], A[5]
if kind == "tight":
    # light crates, and now and then a crate that needs a large tilt before it
    w = [rng.randint(1, max(1, top)) if rng.random() < 0.7 else min(60, k + rng.randint(1, k)) for _ in range(n)]
elif kind == "rare":
    w = [rng.randint(1, max(1, k)) for _ in range(n)]
    for _ in range(max(1, n // 40)):
        w[rng.randrange(n)] = min(60, k + rng.randint(1, max(1, k // 2)))
elif kind == "equal":
    w = [top] * n
elif kind == "even":
    w = [2 * rng.randint(1, max(1, top // 2)) for _ in range(n)]
else:
    w = [rng.randint(1, top) for _ in range(n)]
print(n, q, k)
print(*w)
for _ in range(q):
    if kind == "whole" or (n > 1000 and rng.random() < 0.5):
        l, r = rng.randint(1, max(1, n // 50)), n - rng.randint(0, n // 50)
    elif n > 1000 and rng.random() < 0.6:
        l = rng.randint(1, n)
        r = min(n, l + rng.randint(0, 60))
    else:
        l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
    print(l, max(l, r), rng.choice((-k, k, 0, rng.randint(-k, k), rng.randint(-k, k))))
