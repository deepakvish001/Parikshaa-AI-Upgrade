import random
import sys

# Other kinds: "deep" is a long path without union by size, asked end to end.
# "early" links pairs first and grows their group afterwards.
# "split" keeps odd and even members apart. "rounds" joins equal groups level by level.
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, p, kind = A[1], A[2], A[3], A[4]
if kind in ("deep", "early", "split", "rounds"):
    fr, qs = [], []
    if kind == "deep":
        top = min(n, m + 1)
        fr = [(i + 1, i) for i in range(1, top)]
        qs = [(1, rng.randint(top // 2 + 1, top)) for _ in range(p)]
    elif kind == "early":
        # pairs link first, then their group keeps growing
        pairs = min(m // 4, n // 4)
        fr = [(2 * i + 1, 2 * i + 2) for i in range(pairs)]
        fr += [(1, 2 * rng.randrange(pairs) + 1) for _ in range(pairs)]
        fr += [(rng.randint(1, 2 * pairs), rng.randint(2 * pairs + 1, n)) for _ in range(m - len(fr))]
        qs = [(2 * i + 1, 2 * i + 2) for i in (rng.randrange(pairs) for _ in range(p))]
    elif kind == "split":
        # odd and even members never meet
        fr = [(a, a + 2 * rng.randint(0, (n - a) // 2)) for a in (rng.randint(1, n) for _ in range(m))]
        qs = [(rng.randint(1, n), rng.randint(1, n)) for _ in range(p)]
    else:
        # groups of equal size join in rounds
        size = 1
        while size < n and len(fr) < m:
            for s in range(1, n - size + 1, 2 * size):
                if len(fr) < m:
                    right = min(size, n - s - size + 1)
                    fr.append((s + rng.randrange(size), s + size + rng.randrange(right)))
            size *= 2
        qs = [(rng.randint(1, min(n, 4096)), rng.randint(1, min(n, 4096))) for _ in range(p)]
    print(n, len(fr), p)
    for e in fr + qs:
        print(*e)
    sys.exit()

print(n, m, p)
for i in range(m):
    if kind == "chain" and i + 2 <= n:
        print(i + 1, i + 2)
    else:
        print(rng.randint(1, n), rng.randint(1, n))
top = min(n, m + 1) if kind == "chain" else n
for i in range(p):
    if kind == "chain":
        print(1, rng.randint(top // 2 + 1, top))
    else:
        print(rng.randint(1, n), rng.randint(1, n))
