import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, mode = A[1], A[2], A[3]
# Args: seed n q mode. Modes: rand, few (four ids), distinct, long (ranges near the whole
# list), triples (each id three times in a row), pairs (each id twice, far apart), points
# (one-entry ranges), zigzag (starts rise while ends jump between far and near)
if mode in ("triples", "pairs", "points", "zigzag"):
    if mode == "triples":
        ids = [i // 3 + 1 for i in range(n)]
    elif mode == "pairs":
        ids = [i % (n // 2) + 1 for i in range(n)]
    else:
        ids = arr(n, 1, max(2, n // 2))
    print(n, q)
    print(*ids)
    for i in range(q):
        if mode == "points":
            l = r = rng.choice([1, n, rng.randint(1, n)])
        elif mode == "zigzag":
            l = i * n // q + 1
            r = n if i % 2 else l
        else:
            l = rng.randint(1, n)
            r = min(n, l + rng.choice([0, 1, 2, 3, n // 2 - 1, n // 2, n]))
        print(l, r)
    sys.exit()
if mode == "distinct":
    ids = rng.sample(range(10**8, 10**9), n)
elif mode == "few":
    ids = arr(n, 1, 4)
else:
    ids = arr(n, 1, max(2, n // 2))
print(n, q)
print(*ids)
for _ in range(q):
    if mode == "distinct" or mode == "long":
        l, r = rng.randint(1, max(1, n // 20)), rng.randint(n - n // 20, n)
    else:
        l = rng.randint(1, n)
        r = rng.randint(l, n)
    print(min(l, r), max(l, r))
