import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, S, kind = A[1], A[2], A[3], A[4]
# k groups of g equal places; every third small test has groups of 2
g = 80 if n > 100 else 2 if n > 1 and A[0] % 3 == 0 else 1
k = n // g
n = k * g
print(k, g, q)
limit = arr(k, 1, S)
if kind == "stairs":
    limit.sort()
elif kind == "comb":
    limit = [S if i % 2 else rng.randint(1, max(1, S // 4)) for i in range(k)]
elif kind == "equal":
    limit = [S] * k
elif kind == "runs":
    limit = [limit[i // 5] for i in range(k)]
print(*limit)
high = S
for i in range(q):
    l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
    if kind in ("stairs", "comb", "wide"):
        l, r = rng.randint(1, max(1, n // 40)), rng.randint(n - n // 40, n)
    roll = rng.random()
    if i == q - 1 or roll < 0.25:
        if kind == "wide" and rng.random() < 0.6:
            l = rng.randint(1, n)
            r = min(n, l + rng.randint(0, 3))
        print(3, l, r)
    elif kind == "comb":
        print(1, 1, n, max(1, S - S * i // (2 * q)))
    elif kind == "stairs":
        print(1, l, r, max(1, S - S * i // q))
    elif kind == "refill" and i % 2 or kind != "refill" and roll < 0.5:
        v = rng.randint(1, max(1, S // 3))
        high += v // 2
        print(2, l, r, v)
    else:
        print(1, l, r, rng.randint(max(1, high // 3), high))
        high = max(S, high * 9 // 10)
