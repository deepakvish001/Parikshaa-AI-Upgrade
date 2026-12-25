import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
order = "RYG"


def ring_with(steps):
    now = rng.randrange(3)
    out = []
    for s in steps:
        out.append(order[now])
        now = (now + s) % 3
    return out


def closed(ups):
    while (2 * ups - n) % 3:
        ups += 1 if ups < n else -3
    steps = [1] * ups + [2] * (n - ups)
    return steps


def lay(ups, shuffle):
    steps = closed(ups)
    if shuffle:
        rng.shuffle(steps)
    return ring_with(steps), 2 * steps.count(1) - n


def hide(s, keep):
    return "".join(c if rng.random() < keep else "." for c in s)


if kind in ("yes", "sparse", "dense"):
    s, d = lay(rng.randrange(n + 1), True)
    ring = hide(s, {"yes": 0.5, "sparse": 0.1, "dense": 0.85}[kind])
elif kind == "free":
    d = rng.randrange(-n, n + 1)
    if rng.random() < 0.8:
        _, d = lay(rng.randrange(n + 1), True)
    ring = "." * n
elif kind == "noise":
    d = rng.randrange(-n, n + 1)
    ring = "".join(rng.choice("RYG..........") for _ in range(n))
    if n <= 20 and rng.random() < 0.6:
        _, d = lay(rng.randrange(n + 1), True)
elif kind == "extreme":
    s, d = lay(n if rng.random() < 0.5 else 0, False)
    ring = hide(s, 0.3)
elif kind == "off":
    s, d = lay(rng.randrange(n + 1), True)
    ring = hide(s, 0.3)
    d = d + rng.choice([-6, -3, -1, 1, 2, 3, 6])
    d = max(-n, min(n, d))
elif kind == "clash":
    s, d = lay(rng.randrange(n + 1), True)
    ring = list(hide(s, 0.3))
    i = rng.randrange(n - 1) if n < 100 else n - 2
    ring[i] = ring[i + 1] = "Y"
    ring = "".join(ring)
elif kind == "tail":
    # free front, the tail is forced to turn hard one way: greedy gives the front too much
    half = n // 2
    steps = [1] * half + [2] * (n - half)
    while sum(1 if x == 1 else -1 for x in steps) % 3:
        steps[rng.randrange(half)] = 2
    s = ring_with(steps)
    d = sum(1 if x == 1 else -1 for x in steps)
    ring = "".join(c if (i >= half and i % 1 == 0) or i == 0 else "." for i, c in enumerate(s))
elif kind in ("top", "bottom"):
    ring = "." * n
    d = n if kind == "top" else -n
    while d % 3:
        d += -2 if d > 0 else 2
else:
    ring = "." * n
    d = 0 if n % 2 == 0 else 3
print(n, d)
print(ring)
