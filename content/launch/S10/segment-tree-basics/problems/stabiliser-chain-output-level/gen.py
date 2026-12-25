import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
big = 10**6
def box():
    if kind == "small":
        return rng.randint(-5, 5), rng.randint(-6, 8)
    if kind == "climb":
        return big, rng.randint(-big, big)
    if kind == "floors":
        return rng.randint(-big, 0), rng.randint(-big, big)
    if kind == "drop":
        return -big, rng.randint(-big, -big + 100)
    if kind == "mixed":
        return rng.choice((-big, big, 0)), rng.choice((-big, 0, big))
    if kind == "rare":
        return rng.randint(-3, 3), (big if rng.random() < 0.05 else -big)
    return rng.randint(-20, 20), rng.randint(-20, 20)
boxes = [box() for _ in range(n)]
print(n, q)
print(*[s for s, _ in boxes])
print(*[f for _, f in boxes])
for k in range(q):
    if k < q - 1 and rng.random() < 0.25:
        s, f = box()
        print(1, rng.randint(1, n), s, f)
    else:
        l = rng.randint(1, n)
        r = rng.randint(l, n)
        if n > 100 and kind != "mix":
            l, r = rng.randint(1, 3), n - rng.randint(0, 2)
        v = rng.randint(-10, 10) if kind in ("small", "rare", "mix") else rng.choice((-big, 0, big))
        print(2, l, r, v)
