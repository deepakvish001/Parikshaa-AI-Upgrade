import random
import sys

# Other kinds: "leader" keeps moving the first student of a big group. "drain" empties groups by
# moves. "alone" repeats events that change nothing. "deep" is a long path without union by size.
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
if kind in ("leader", "drain", "alone", "deep"):
    out = []
    if kind == "leader":
        # the student the group is built around keeps leaving and coming back
        k = min(n, q // 4)
        out = [(1, 1, i) for i in range(2, k + 1)]
        while len(out) < q - 1:
            x = rng.choice([1, 1, 2, rng.randint(1, k)])
            out.append(rng.choice([(3, x), (2, x, rng.randint(1, k)), (4, rng.randint(1, k)), (4, x)]))
    elif kind == "drain":
        # whole groups move away one student at a time until they are empty
        size = 5
        order = rng.sample(range(1, n + 1), n)
        for s in range(0, n - 2 * size + 1, 2 * size):
            old, new = order[s:s + size], order[s + size:s + 2 * size]
            out += [(1, old[0], v) for v in old[1:]]
            out += [(2, v, rng.choice(new)) for v in old]
            out.append((4, rng.choice(old)))
    elif kind == "alone":
        # leaving when already alone, moving to oneself, merging with oneself
        while len(out) < q - 1:
            x, y = rng.randint(1, min(n, 6)), rng.randint(1, min(n, 6))
            out.append(rng.choice([(3, x), (3, x), (2, x, x), (2, x, y), (1, x, x), (1, x, y), (4, x)]))
    else:
        # a long path without union by size, then questions at its far end
        top = min(n, q // 2)
        out = [(1, i + 1, i) for i in range(1, top)]
        out += [(3, top)]
        out += [(4, 1)] * (q - len(out))
    out = out[:q - 1] + [(4, 1)]
    print(n, len(out))
    for e in out:
        print(*e)
    sys.exit()

print(n, q)
for i in range(q):
    if kind == "chain":
        if i < q // 2:
            print(1, 1, rng.randint(1, n))
        else:
            print(4, rng.randint(1, n))
        continue
    t = 4 if i == q - 1 else rng.choice([1, 1, 1, 2, 2, 3, 4, 4])
    if t <= 2:
        print(t, rng.randint(1, n), rng.randint(1, n))
    else:
        print(t, rng.randint(1, n))
