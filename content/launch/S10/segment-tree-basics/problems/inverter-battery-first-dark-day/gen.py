import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
big = 10**9
def day():
    if kind == "small":
        return rng.randint(-4, 4)
    if kind == "gain":
        return rng.choice((big, big, -1))
    if kind == "calm":
        return rng.choice((0, 0, 1))
    if kind == "drain":
        return -big
    if kind == "wave":
        return rng.choice((-5, 5))
    if kind == "late":
        return 0
    return rng.randint(-big, big)
a = [day() for _ in range(n)]
if kind == "late":
    a[-1] = -big
if kind == "wave":
    a = [5 if i % 2 else -5 for i in range(n)]
print(n, q)
print(*a)
for t in range(q):
    if t < q - 1 and kind not in ("late", "calm") and rng.random() < 0.25:
        print(1, rng.randint(1, n), day())
    else:
        l = rng.randint(1, n)
        if n > 100 and kind != "mix":
            l = rng.randint(1, 3)
        c = rng.randint(0, 10) if kind in ("small", "wave", "mix") else rng.choice((0, big, rng.randint(0, big)))
        if kind == "late":
            c = rng.choice((0, big - 1, big))
        print(2, min(l, n), c)
