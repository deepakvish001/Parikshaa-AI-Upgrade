import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, kind = A[1], A[2]
def one():
    a, b = rng.randint(1, n), rng.randint(1, n)
    return (min(a, b), max(a, b))
def near(i, k):
    return (max(1, i - rng.randint(0, k)), min(n, i + rng.randint(0, k)))
S = []
if kind == "any":
    S = [one() for _ in range(n)]
elif kind == "short":
    for i in range(n):
        a = rng.randint(1, n)
        S.append((a, min(n, a + rng.randint(0, 2))))
elif kind == "step":
    S = [(min(n, i + 1), min(n, i + 1)) for i in range(1, n + 1)]
elif kind == "back":
    S = [(max(1, i - 1), max(1, i - 1)) for i in range(1, n + 1)]
elif kind == "ring":
    S = [(i + 1, i + 1) if i < n else (1, 1) for i in range(1, n + 1)]
elif kind == "perm":
    S = [(p, p) for p in perm(n)]
elif kind == "cycles":
    order = perm(n)
    S = [None] * n
    at = 0
    while at < n:
        s = rng.randint(1, max(1, n // rng.choice((2, 5, 20))))
        ring = order[at:at + s]
        for j, x in enumerate(ring):
            y = ring[(j + 1) % len(ring)]
            S[x - 1] = (y, y)
        at += s
elif kind == "self":
    S = [(i, i) for i in range(1, n + 1)]
elif kind == "full":
    S = [(1, n)] * n
elif kind == "left":
    S = [(1, i) for i in range(1, n + 1)]
elif kind == "right":
    S = [(i, n) for i in range(1, n + 1)]
elif kind == "prefix":
    S = [(1, max(1, i - 1)) for i in range(1, n + 1)]
elif kind == "window":
    S = [near(i, 3) for i in range(1, n + 1)]
elif kind == "both":
    S = [(max(1, i - 1), min(n, i + 1)) for i in range(1, n + 1)]
elif kind == "nest":
    S = [(min(i, n + 1 - i), max(i, n + 1 - i)) for i in range(1, n + 1)]
elif kind == "blocks":
    w = max(2, int(n ** 0.5))
    S = [(a, min(n, a + w - 1)) for a in (((i // w) * w + 1) for i in range(n))]
elif kind == "jump":
    for i in range(1, n + 1):
        a = rng.randint(1, n)
        S.append((a, a) if rng.random() < 0.7 else (a, min(n, a + rng.randint(0, 3))))
elif kind == "ahead":
    S = [(min(n, i + 1), min(n, i + 1 + rng.randint(0, 50))) for i in range(1, n + 1)]
    for i in range(0, n, 997):
        S[i] = (max(1, i - 900), min(n, i + 1))
else:
    S = [(rng.randint(1, max(1, i - 1)), min(n, i + 1)) for i in range(1, n + 1)]
print(n)
for a, b in S:
    print(a, b)
