import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])
# Args: id n m top [mode]. Without mode: m random roads, w in 1..top, r in 0..top.
# Modes: chain, bell, detour, shut (see below); only shut reads m among them.

n, m, top = A[1], A[2], A[3]
mode = A[4] if len(A) > 4 else ""
if mode == "chain":
    print(n, n - 1)
    for i in range(n - 1, 0, -1):
        print(i, i + 1, rng.randint(1, 3), rng.randint(3, 6), rng.randint(0, 3))
elif mode == "bell":
    # every crossing fills the whole open period, and the gate stays shut for long
    print(n, n - 1)
    for i in range(1, n):
        w = rng.randint(top // 2, top)
        print(i, i + 1, w, w, top)
elif mode == "detour":
    # a direct road from junction 1 is found first but a long chain is much faster
    print(n, 2 * n - 3)
    for i in range(1, n):
        print(i, i + 1, 1, 10000, 0)
    for i in range(3, n + 1):
        print(1, i, 10000, 10000, rng.randint(0, 10000))
elif mode == "shut":
    # the last road is never open long enough
    print(n, m)
    for i in range(1, n - 1):
        print(i, i + 1, 1, 1, rng.randint(0, 3))
    for _ in range(m - (n - 2)):
        u, v = rng.sample(range(1, n), 2)
        w = rng.randint(1, top)
        print(u, v, w, 2 * w, rng.randint(0, top))
else:
    print(n, m)
    for _ in range(m):
        u, v = rng.sample(range(1, n + 1), 2)
        w = rng.randint(1, top)
        print(u, v, w, rng.randint(max(1, w - 1), min(10000, 2 * w)), rng.randint(0, top))
