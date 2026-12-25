import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind, top = A[1], A[2], A[3]
rich = [963761198400, 866421317120 // 2, 897612484786, 735134400, 97772875200, 2**39, 3**25, 10**12, 200560490130]
if kind == "random":
    a = arr(n, 1, top)
elif kind == "two":
    g, h = rng.randint(1, max(1, top // 4)), rng.randint(1, max(1, top // 4))
    a = [x * rng.randint(1, top // x) for x in [rng.choice([g, h]) for _ in range(n)]]
elif kind == "smooth":
    a = []
    for _ in range(n):
        x = 1
        while True:
            p = rng.choice([2, 2, 3, 3, 5, 7])
            if x * p > top or rng.random() < 0.08:
                break
            x *= p
        a.append(x)
elif kind == "same":
    a = [top] * n
elif kind == "common":
    g = rng.randint(2, max(2, top // 5))
    a = [g * rng.randint(1, max(1, top // g)) for _ in range(n)]
elif kind == "three":
    a = [rng.choice([6, 10, 15, 30, 12, 20, 45]) * rng.randint(1, 3) for _ in range(n)]
elif kind == "late":
    # nearly all jars look fine for every ladle; the last ones break it
    a = [rich[top]] + [6 * rng.randint(1, 10**12 // 6) for _ in range(n - 3)] + [999999999989, 999999999961]
elif kind == "deep":
    p = [2, 3][top]
    limit = [39, 25][top]
    a = [p**limit] + [p ** rng.randint(limit // 2, limit) if rng.random() < 0.5 else p ** rng.randint(0, limit // 2) * 7**rng.randint(4, 5) for _ in range(n - 1)]
elif kind == "split":
    big = rich[top]
    g = 1
    for p in [2, 2, 2, 3, 3, 5, 7, 11, 13]:
        if big % (g * p) == 0:
            g *= p
    h = 999983
    a = [big] + [g * rng.randint(1, 10**12 // g) if rng.random() < 0.6 else h * rng.randint(1, 10**12 // h) for _ in range(n - 1)]
else:
    a = [999999999989] + [rng.choice([999999999989, 999983 * rng.randint(1, 10**6)]) for _ in range(n - 1)]
if kind not in ("late", "deep", "split", "prime"):
    rng.shuffle(a)
print(n)
print(*a)
