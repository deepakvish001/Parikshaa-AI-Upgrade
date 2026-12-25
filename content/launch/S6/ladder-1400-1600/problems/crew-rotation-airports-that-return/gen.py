import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


# Args: seed n kind. kind: rand, perm, chain, ring; bigring (one loop under shuffled numbers); lasso (a long
# tail into a loop of half the airports, shuffled numbers); pairs (n/2 loops of two); small (many loops of
# 1 to 5 airports, each with a tail).
n, kind = A[1], A[2]
print(n)
if kind in ("bigring", "lasso", "pairs", "small"):
    name = perm(n)
    nxt = [0] * (n + 1)
    if kind == "pairs":
        for i in range(0, n - 1, 2):
            nxt[name[i]], nxt[name[i + 1]] = name[i + 1], name[i]
    elif kind == "small":
        at = 0
        while at < n:
            size = min(rng.randint(1, 5), n - at)
            tail = min(rng.randint(0, 5), n - at - size)
            loop = name[at : at + size]
            for i, a in enumerate(loop):
                nxt[a] = loop[(i + 1) % size]
            to = loop[0]
            for a in name[at + size : at + size + tail]:
                nxt[a] = to
                to = a
            at += size + tail
    else:
        for i in range(n - 1):
            nxt[name[i]] = name[i + 1]
        nxt[name[n - 1]] = name[0 if kind == "bigring" else n // 2]
    for i in range(1, n + 1):
        nxt[i] = nxt[i] or i
    print(*nxt[1:])
    sys.exit()
if kind == "rand":
    print(*[rng.randint(1, n) for _ in range(n)])
elif kind == "perm":
    print(*perm(n))
elif kind == "chain":
    print(*([i + 1 for i in range(1, n)] + [n]))
else:
    print(*([i + 1 for i in range(1, n)] + [1]))
