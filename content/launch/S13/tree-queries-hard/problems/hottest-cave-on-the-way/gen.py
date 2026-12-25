import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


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


def tree(n, kind):
    # parent of cave 2..n, always a smaller number
    if kind == "arms":
        return [max(1, i - 2) for i in range(2, n + 1)]
    if kind == "comb":
        half = (n + 1) // 2
        return [i - 1 if i <= half else i - half for i in range(2, n + 1)]
    if kind == "bush":
        k = max(1, int(n ** 0.5))
        return [i - k if i > k + 1 else 1 for i in range(2, n + 1)]
    return parents(n, kind)


def low(n):
    # a cave with a large number: deep in the long kinds of mine
    return n - rng.randint(0, min(n - 1, 3))


n, q, kind, mode = A[1], A[2], A[3], A[4]
print(n, q)
print(*tree(n, kind))
few = [rng.randint(1, n) for _ in range(4)]
turn = perm(n)
most = 10 ** 5 if n > 100 or mode == "wild" else 6
if mode in ("chase", "march"):
    # one cave after another starts, each faster than the ones before it: they overtake each other all the time
    part = min(n, q // 2)
    for j in range(part):
        v = turn[j] if mode == "chase" else 1 + j * n // part
        print(1, v, (j + 1) * most // part)
elif mode == "brake":
    # the hottest caves are slow, the cold ones are fast
    part = min(n, q // 2)
    for j in range(part):
        print(1, turn[j], j * most // part - (most if rng.random() < 0.3 else 0))
else:
    part = 0
for i in range(part + 1, q + 1):
    share = {"long": 0.1, "swing": 0.7}.get(mode, 0.1 if part else 0.5)
    if i < q and rng.random() < share:
        v = rng.choice(few) if mode in ("few", "swing") else rng.randint(1, n)
        if mode == "cold":
            r = -rng.randint(0, most)
        elif mode == "swing":
            r = rng.choice([-most, most, most - 1, 0])
        elif mode == "top":
            r = most
        else:
            r = rng.randint(-most, most)
        print(1, v, r)
        continue
    if mode in ("few", "swing"):
        u, v = rng.choice(few), rng.choice(few)
    elif mode == "long":
        u, v = rng.randint(1, min(n, 3)), low(n)
    elif part and rng.random() < 0.7:
        u, v = rng.choice([(low(n), low(n)), (low(n), rng.randint(1, n)), (1, low(n))])
    else:
        u, v = rng.randint(1, n), rng.randint(1, n)
    if rng.random() < 0.5:
        u, v = v, u
    print(2, u, v)
