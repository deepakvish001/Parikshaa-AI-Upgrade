import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, kind = A[1], A[2], A[3]
d = rng.randint(1, max(1, n // 3))
votes = arr(n, 1, 10**6)
if kind == "small":
    votes = arr(n, 1, 5)
elif kind == "equal":
    votes = [rng.randint(1, 10**6)] * n
elif kind == "two":
    votes = [rng.choice((4, 9)) for _ in range(n)]
elif kind == "up":
    votes = sorted(arr(n, 1, 10**6))
    d = rng.randint(1, n)
elif kind == "down":
    votes = sorted(arr(n, 1, 10**6), reverse=True)
elif kind == "zig":
    votes = [10**6 - i % 2 * rng.randint(1, 3) for i in range(n)]
    d = 1
elif kind == "wide":
    d = n
elif kind == "narrow":
    d = 1
elif kind == "gap":
    d = rng.randint(1, max(1, n // 2))
    votes = arr(n, 1, 9)
    for i in range(0, n, d + rng.randint(0, 1)):
        votes[i] = 10
print(n, q, d)
print(*votes)
for i in range(q):
    if kind in ("zig", "equal", "narrow", "wide"):
        l = rng.randint(1, 1 + n // 20)
        r = rng.randint(max(l, n - n // 20), n)
    else:
        l, r = rng.randint(1, n), rng.randint(1, n)
        l, r = min(l, r), max(l, r)
    print(l, r)
