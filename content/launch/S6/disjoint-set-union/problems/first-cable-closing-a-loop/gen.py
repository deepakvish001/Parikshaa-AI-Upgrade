import random
import sys

# Other kinds: "deep" is a long path without union by size, then loops at its far end.
# "twice" lays every cable again in the other direction. "merge" joins many small networks
# and closes loops only at the end. "tree" wastes nothing.
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
if kind in ("deep", "twice", "merge", "tree"):
    order = rng.sample(range(1, n + 1), n)
    c = []
    if kind == "deep":
        # a long path without union by size, then its far end is asked again and again
        top = min(n, m // 2)
        c = [(i + 1, i) for i in range(1, top)]
        c += [(1, 2)] * (m - len(c))
    elif kind == "twice":
        # separate pairs, then the same pairs laid again the other way round
        k = min(n // 2, m // 2)
        c = [(order[2 * i], order[2 * i + 1]) for i in range(k)]
        c += [(b, a) for a, b in c]
    elif kind == "merge":
        # many small stars joined by their leaves first, loops only at the very end
        size = 8
        blocks = n // size
        for s in range(blocks):
            c += [(order[s * size], order[s * size + i]) for i in range(1, size)]
        step = 1
        while step < blocks:
            for s in range(0, blocks - step, 2 * step):
                c.append((order[s * size + size - 1], order[(s + step) * size + size - 1]))
            step *= 2
        c = c[:m - 20]
        c += [tuple(rng.sample(order[:blocks * size], 2)) for _ in range(20)]
    else:
        # a random tree, so nothing is wasted
        c = [(order[i], order[rng.randrange(i)]) for i in range(1, min(n, m + 1))]
    c = c[:m]
    print(n, len(c))
    for e in c:
        print(*e)
    sys.exit()

print(n, m)
for i in range(m):
    if kind == "chain" and i + 2 <= n:
        print(i + 1, i + 2)
    elif kind == "late":
        if i < m - 1 and i + 2 <= n:
            print(i + 2, rng.randint(1, i + 1))
        else:
            print(1, 2)
    else:
        a = rng.randint(1, n)
        b = rng.randint(1, n - 1)
        print(a, b + (b >= a))
