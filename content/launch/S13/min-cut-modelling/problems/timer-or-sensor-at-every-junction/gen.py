import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, m, top, kind = A[1], A[2], A[3], A[4]
side = [rng.randint(0, 1) for _ in range(n + 1)]
pairs = []
if kind == "same":
    side = [0] * (n + 1)
if kind == "grid":
    wide = max(1, int(n ** 0.5))
    for i in range(1, n + 1):
        if i % wide and i < n:
            pairs.append((i, i + 1))
        if i + wide <= n:
            pairs.append((i, i + wide))
    side = [((i - 1) // wide + (i - 1) % wide) % 2 for i in range(n + 1)]
elif kind == "path":
    order = perm(n)
    pairs = [(order[i], order[i + 1]) for i in range(n - 1)]
elif kind == "parts":
    half = max(2, n // 3)
    while len(pairs) < m:
        base = rng.randint(0, (n - 1) // half) * half
        hi = min(n, base + half)
        if hi - base < 2:
            continue
        pairs.append(tuple(rng.sample(range(base + 1, hi + 1), 2)))
elif n > 1:
    for _ in range(m):
        pairs.append(tuple(rng.sample(range(1, n + 1), 2)))
timer = [rng.randint(0, top) for _ in range(n)]
sensor = [rng.randint(0, top) for _ in range(n)]
fine = top
if kind == "groups":
    # one junction of each group of 5 wants the other label strongly, the rest weakly
    pairs = []
    for i in range(1, n + 1):
        lead = (i - 1) // 5 * 5 + 1
        if i > lead:
            pairs.append((i - 1, i))
        strong = i == lead
        a, b = (top, 0) if strong else (0, top // 5)
        if side[i]:
            a, b = b, a
        timer[i - 1], sensor[i - 1] = a, b
if kind == "huge":
    timer = [top - rng.randint(0, 9) for _ in range(n)]
    sensor = [top - rng.randint(0, 9) for _ in range(n)]
if kind == "tight":
    fine = max(1, top * n // max(1, 4 * m))
print(n, len(pairs))
print(*timer)
print(*sensor)
for u, v in pairs:
    w = top // 2 if kind == "groups" else rng.randint(0, fine)
    print(u, v, side[u] ^ side[v], w)
