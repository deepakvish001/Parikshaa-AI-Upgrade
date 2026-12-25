import random
import sys

# Args: seed n q kind (kind: rand, ring, line, perm, few, fork, rings, tails, deep)
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, q, kind = A[1], A[2], A[3]
print(n, q)
if kind == "ring":
    nxt = [i + 1 for i in range(1, n)] + [1]
elif kind == "deep":
    nxt = [1] + [i - 1 for i in range(2, n + 1)]
elif kind == "fork":
    # two chains of the same length that join at member 1
    L = (n - 1) // 2
    nxt = [1] + [1 if i in (2, L + 2) else i - 1 for i in range(2, 2 * L + 2)]
    nxt += [1] * (n - len(nxt))
elif kind == "rings":
    h = n // 2
    nxt = [i % h + 1 for i in range(1, h + 1)] + [i + 1 for i in range(h + 1, n)] + [h + 1]
elif kind == "tails":
    # a ring of 101 members with one long tail leading into it
    nxt = [i % 101 + 1 for i in range(1, 102)] + [i - 1 for i in range(102, n + 1)]
elif kind == "line":
    nxt = [1] + [i - 1 for i in range(2, n + 1)]
elif kind == "perm":
    nxt = perm(n)
elif kind == "few":
    nxt = [rng.randint(1, min(n, 3)) for _ in range(n)]
else:
    nxt = [rng.randint(1, n) for _ in range(n)]
print(*nxt)
for _ in range(q):
    if kind == "fork":
        L = (n - 1) // 2
        x = rng.randint(L // 2, L)
        print(1 + x, 1 + L + (x if rng.random() < 0.8 else rng.randint(1, L)))
    elif kind == "rings":
        print(rng.randint(1, n // 2), rng.randint(1, n))
    elif kind == "tails":
        a = rng.randint(n // 2, n)
        if rng.random() < 0.7:
            print(a, a - 101 * rng.randint(1, (a - 102) // 101))
        else:
            print(a, rng.randint(1, n))
    elif kind == "deep":
        print(rng.randint(n - 50, n), rng.randint(1, n))
    else:
        print(rng.randint(1, n), rng.randint(1, n))
