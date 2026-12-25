import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: seed n m conn top [mode]. mode "twins": two sets of roads with the same spread, the cheaper
# one first; "cheaptrap": the cheapest plan has a large spread, an even plan sits among costly roads;
# "middle": the even plan uses costs in the middle of the range; "tiepile": very few different costs
n, m, conn = A[1], A[2], A[3]
if len(A) > 5:
    mode, top = A[5], A[4]
    def tree(lo, hi):
        p = list(range(1, n + 1))
        rng.shuffle(p)
        t = [(p[i], p[rng.randrange(i)], rng.randint(lo, hi)) for i in range(1, n)]
        t[0] = (t[0][0], t[0][1], lo)
        t[1] = (t[1][0], t[1][1], hi)
        return t
    out = []
    if mode == "twins":
        w = top // 100
        out = tree(w, 2 * w) + tree(50 * w, 51 * w)
        while len(out) < m:
            u, v = rng.sample(range(1, n + 1), 2)
            out.append((u, v, rng.choice([rng.randint(w, 2 * w), rng.randint(50 * w, 51 * w)])))
    elif mode == "cheaptrap":
        out = tree(top - 50, top)
        for i in range(2, n + 1):
            out.append((i, rng.randint(1, i - 1), rng.randint(1, top // 2)))
        while len(out) < m:
            u, v = rng.sample(range(1, n), 2)
            out.append((u, v, rng.randint(1, top // 2)))
    elif mode == "middle":
        out = tree(top // 2, top // 2 + 30)
        leaf = list(range(2, n + 1))
        for i in leaf:
            if len(out) < m - 200:
                u = rng.randint(1, i - 1)
                out.append((u, i, rng.randint(1, top // 4)))
        while len(out) < m:
            u, v = rng.sample(range(1, n // 2), 2)
            out.append((u, v, rng.randint(3 * top // 4, top)))
    else:
        out = [(rng.randint(1, i - 1), i, rng.randint(1, 3)) for i in range(2, n + 1)]
        while len(out) < m:
            u, v = rng.sample(range(1, n + 1), 2)
            out.append((u, v, rng.randint(1, 3)))
    rng.shuffle(out)
    print(n, len(out))
    for r in out:
        print(*r)
    sys.exit()
if n == 1:
    print(1, 0)
else:
    out = []
    if conn == 1:
        for i in range(2, n + 1):
            out.append((rng.randint(1, i - 1), i))
    while len(out) < m:
        u, v = rng.sample(range(1, (n if conn else n - 1) + 1), 2) if n > 2 or conn else (1, 1)
        if u == v:
            break
        out.append((u, v))
    rng.shuffle(out)
    print(n, len(out))
    for u, v in out:
        print(u, v, rng.randint(1, A[4]))
