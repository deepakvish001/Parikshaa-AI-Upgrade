import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, C, M, kind = A[1], A[2], A[3], A[4], A[5]
# cycles are M * k + base, so that the answers are often larger than 1
base = rng.randint(0, M - 1)


def cycle(top):
    return min(C, max(1, M * rng.randint(0, max(0, (top - base) // M)) + base))


# the pattern has length k; about every third small test repeats it
k = min(n, 5000)
if k <= 100 and A[0] % 3 == 0:
    k = (n + 1) // 2
print(n, k, q)
first = [cycle(C) for _ in range(k)]
if kind == "stairs":
    first.sort()
elif kind == "equal":
    first = [cycle(C)] * k
elif kind == "few":
    three = [cycle(C) for _ in range(3)]
    first = [rng.choice(three) for _ in range(k)]
print(*first)
for i in range(q):
    l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
    if kind in ("stairs", "wide"):
        l, r = rng.randint(1, max(1, n // 40)), rng.randint(n - n // 40, n)
    roll = rng.random()
    if i == q - 1 or roll < 0.35:
        if kind == "wide" and rng.random() < 0.6:
            l = rng.randint(1, n)
            r = min(n, l + rng.randint(0, 5))
        d = rng.randint(0, max(0, (C - M) // M)) * M + (M - base) % M
        print(3, l, r, min(C, d) if rng.random() < 0.9 else rng.randint(0, C))
    elif roll < (0.7 if kind in ("refill", "few") else 0.5):
        print(2, rng.randint(1, n), cycle(C))
    elif kind == "stairs":
        print(1, l, r, cycle(max(1, C - C * i // q)))
    elif kind == "refill":
        print(1, l, r, max(cycle(C), C // 2))
    else:
        print(1, l, r, max(cycle(C), cycle(C)))
