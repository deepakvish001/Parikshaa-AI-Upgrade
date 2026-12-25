import random
import sys

# Args: seed n m kind(dag|cycle|chain|tail|ladder|fan)

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, m, kind = A[1], A[2], A[3]
if kind in ("tail", "ladder", "fan"):
    t = arr(n, 1, 10000)
    if kind == "tail":
        # a long chain whose last part goes round in a circle
        e = [(i, i + 1) for i in range(1, n)] + [(n, n - 5)]
    elif kind == "ladder":
        # many diamonds in a row: very many routes, depth thousands
        e = []
        for at in range(1, n - 2, 3):
            for mid in (at + 1, at + 2):
                e += [(at, mid), (mid, at + 3)]
    else:
        # the last substation waits for all, the slowest feeder listed first
        t = [10000 - i // 4 for i in range(n)]
        e = [(i, n) for i in range(1, n)]
    if kind != "fan":
        rng.shuffle(e)
    print(n, len(e))
    print(*t)
    for a, b in e:
        print(a, b)
    sys.exit()
if kind == "chain":
    e = [(i, i + 1) for i in range(n - 1, 0, -1)]
    label = list(range(1, n + 1))
else:
    label = perm(n)
    seen = set()
    while len(seen) < min(m, n * (n - 1) // 2):
        a, b = rng.randint(1, n), rng.randint(1, n)
        if a != b:
            seen.add((min(a, b), max(a, b)))
    e = sorted(seen)
    rng.shuffle(e)
    if kind == "cycle" and e:
        a, b = e[0]
        if (b, a) not in seen:
            e.append((b, a))
print(n, len(e))
print(*arr(n, 1, 10000))
for a, b in e:
    print(label[a - 1], label[b - 1])
