import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


kind = A[1]
if kind == "small":
    n = rng.randint(1, 7)
    k = rng.choice([2, 3, 4, 6])
    lanes = []
    if rng.random() < 0.6:
        mark = [rng.randrange(k) for _ in range(n)]
        for _ in range(rng.randint(0, 12)):
            a, b = rng.randrange(n), rng.randrange(n)
            lanes.append((a + 1, b + 1, (mark[b] - mark[a]) % k))
        if lanes and rng.random() < 0.5:
            i = rng.randrange(len(lanes))
            a, b, c = lanes[i]
            lanes[i] = (a, b, (c + 1) % k)
    else:
        for _ in range(rng.randint(0, 11)):
            lanes.append((rng.randint(1, n), rng.randint(1, n), rng.randrange(k)))
else:
    n = 30000
    k = 10**9
    p = perm(n)
    mark = [rng.randrange(k) for _ in range(n + 1)]
    def good(a, b):
        return (a, b, (mark[b] - mark[a]) % k)
    lanes = []
    if kind in ("ring", "ringbad", "fullturn"):
        for i in range(n):
            lanes.append(good(p[i], p[(i + 1) % n]))
        if kind == "ringbad":
            a, b, c = lanes[rng.randrange(n)]
            lanes[0] = (lanes[0][0], lanes[0][1], (lanes[0][2] + 1) % k)
    elif kind == "blocks":
        size = 50
        for s in range(0, n, size):
            block = p[s:s + size]
            for i in range(len(block)):
                lanes.append(good(block[i], block[(i + 1) % len(block)]))
            if rng.random() < 0.5:
                lanes.append((block[0], block[1], rng.randrange(k)))
            if len(lanes) < 29000 and s + size < n:
                lanes.append((block[2], p[s + size], rng.randrange(k)))
        lanes = lanes[:30000]
    elif kind == "chain":
        for i in range(n - 1):
            lanes.append((p[i], p[i + 1], rng.randrange(k)))
    else:
        for _ in range(30000):
            a, b = rng.randint(1, n), rng.randint(1, n)
            lanes.append(good(a, b) if rng.random() < 0.9999 else (a, b, rng.randrange(k)))
    rng.shuffle(lanes)
print(n, len(lanes), k)
for x in lanes:
    print(*x)
