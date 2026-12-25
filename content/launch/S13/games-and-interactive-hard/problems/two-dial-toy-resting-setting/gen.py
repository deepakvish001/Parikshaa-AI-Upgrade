import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, k, kind = A[:4]
r = []
def add(a, b, p, q):
    if len(r) < 2000:
        r.append([min(n, max(1, v)) for v in (a, b, p, q)])
R = lambda: rng.randint(1, n)
if kind == "random":
    for _ in range(k):
        add(R(), R(), R(), R())
elif kind == "cross":
    # each dial follows the other one
    for _ in range(k // 2):
        add(1, R(), R(), 1)
        add(R(), 1, 1, R())
elif kind == "close":
    # rules that push a little up or down
    d = max(1, n // 10)
    for _ in range(k):
        a, b = R(), R()
        add(a, b, a + rng.randint(-d, d), b + rng.randint(-d, d))
elif kind == "stairs":
    # one step a press from both ends; the only resting setting is (c, c)
    h = max(1, min(k // 2, n // 3))
    c = rng.randint(h + 1, max(h + 1, n - h))
    for t in range(1, h + 1):
        add(t, t, t + 1, t + 1)
        add(n - t + 1, n - t + 1, max(c, n - t), max(c, n - t))
    add(h + 1, h + 1, c, c)
elif kind == "zigzag":
    # the left dial wants y + 1, the right dial wants x
    h = max(1, min(k // 4, n // 3))
    c = rng.randint(h + 1, max(h + 1, n - h))
    for t in range(1, h + 1):
        add(1, t, t + 1, 1)
        add(t, 1, 1, t)
        add(1, n - t + 1, max(c, n - t), 1)
        add(n - t + 1, 1, 1, n - t + 1)
    add(1, h + 1, c, 1)
    add(h + 1, 1, 1, h + 1)
    add(c, 1, 1, c)
elif kind == "twist":
    # in the middle row a high left dial rests, but the resting settings are at the low end
    for _ in range(max(1, k // 4)):
        x, y = R(), R()
        add(x, 1, x, 1)
        add(1, y, 1, y if rng.random() < 0.3 else max(1, y - rng.randint(0, max(1, n // 4))))
        add(x, R(), rng.randint(x, n), R())
        add(1, 1, 1 + rng.randint(0, n // 8), 1 + rng.randint(0, n // 8))
elif kind == "allrest":
    for _ in range(k):
        a, b = R(), R()
        add(a, 1, a, 1)
        add(1, b, 1, b)
elif kind == "trap":
    # low and high left dials rest in the same row and send the right dial different ways
    m = (n + 1) // 2
    b = rng.randint(m + 1, n)
    add(1, 1, rng.randint(1, m), R())
    add(b, 1, b, rng.randint(m, n))
    add(R(), R(), R(), R())
elif kind == "last":
    # only the largest setting rests
    add(1, 1, n - 1, n - 1)
    add(n - 1, n - 1, n, n - 1)
    add(n, n - 1, n, n)
rng.shuffle(r)
print(n, len(r))
for e in r:
    print(*e)
