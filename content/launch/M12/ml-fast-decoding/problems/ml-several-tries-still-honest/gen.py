import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, V, M, kind = A[0], A[1], A[2], A[3], A[4]
full = kind.startswith("full")
out = [str(t)]
for _ in range(t):
    n = V if full else rng.randint(1, V)
    m = M if full else rng.randint(1, M)
    if kind == "small":
        p = [rng.randint(0, 4) for _ in range(n)]
        q = [rng.randint(0, 4) for _ in range(n)]
    elif kind == "same":
        p = [rng.randint(0, 9) for _ in range(n)]
        k = rng.randint(1, 3)
        q = [k * x for x in p]
        if n > 1 and rng.random() < 0.6:
            q[rng.randrange(n)] += 1
    elif kind == "apart":
        cut = rng.randint(0, n)
        p = [rng.randint(1, 9) if y < cut else 0 for y in range(n)]
        q = [rng.randint(1, 9) if y >= cut - rng.randint(0, 1) else 0 for y in range(n)]
    elif kind == "fullslow":
        # the first tokens are wanted often and offered almost never, so nearly every guess is needed
        p = [rng.randint(1, 99) for _ in range(n)]
        q = [rng.randint(1, 99) for _ in range(n)]
        for y in range(5):
            p[y], q[y] = 400000, y + 1
        q[7] = 1000000
    else:
        p = [int(1 + 999 * rng.random() ** 4) for _ in range(n)]
        q = [max(0, int(x * rng.uniform(0.1, 2)) + rng.randint(-3, 3)) for x in p]
        if kind == "rare":
            w = rng.randrange(n)
            p[w], q[w] = 3000, 1
    if sum(p) == 0:
        p[0] = 1
    if sum(q) == 0:
        q[-1] = 1
    order = list(range(n))
    rng.shuffle(order)
    out += ["%d %d" % (n, m), " ".join(str(p[y]) for y in order), " ".join(str(q[y]) for y in order)]
print("\n".join(out))
