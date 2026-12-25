import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


def parents(n, kind="random"):
    # parent of node 2..n (node 1 is the root), every parent smaller than its child
    if kind == "path":
        return list(range(1, n))
    if kind == "star":
        return [1] * (n - 1)
    if kind == "binary":
        return [i // 2 for i in range(2, n + 1)]
    if kind == "deep":
        return [rng.randint(max(1, i - 3), i - 1) for i in range(2, n + 1)]
    return [rng.randint(1, i - 1) for i in range(2, n + 1)]


n, kind, mode, kinds, mw = A[1:6]
if kind == "spine":
    h = n // 3
    up, last = [], 1
    spine = [1]
    while len(up) < n - 1:
        me = len(up) + 2
        if len(spine) >= h:
            up.append(spine[-1] if len(up) % 40 else spine[-2])
        elif len(up) % 2 == 0:
            up.append(spine[-1])
            spine.append(me)
        else:
            up.append(spine[-2])
elif kind == "cater":
    up = [i - 1 if i % 2 == 0 else i - 2 for i in range(2, n + 1)]
elif kind == "hubs":
    h = max(1, int(n ** 0.5))
    up = [rng.randint(1, i - 1) if i <= h else rng.randint(1, h) for i in range(2, n + 1)]
else:
    up = parents(n, kind)
inner = set(up)
w = arr(n, 1, mw)
gas = arr(n, 1, kinds)
if mode == "leaves":
    gas = [0 if i + 1 in inner else g for i, g in enumerate(gas)]
elif mode == "own":
    gas = [0 if i + 1 in inner else i + 1 for i in range(n)]
    w = [rng.randint(max(1, mw - 2), mw) for _ in range(n)]
elif mode == "some":
    gas = [g if rng.random() < 0.4 else 0 for g in gas]
elif mode == "few":
    gas = [g if rng.random() < 0.1 else 0 for g in gas]
elif mode == "same":
    w = [mw] * n
    gas = [0 if i + 1 in inner else g for i, g in enumerate(gas)]
print(n)
print(*gas)
for i in range(2, n + 1):
    print(up[i - 2], w[i - 1])
