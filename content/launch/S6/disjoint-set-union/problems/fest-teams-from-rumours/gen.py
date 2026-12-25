import random
import sys

# Other kinds: "deep" is a long path without union by size. "contra" repeats rumours inside one
# group, half false. "rounds" joins equal groups. "sparse" has few students named, many self rumours.
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
if kind in ("deep", "contra", "rounds", "sparse"):
    team = [rng.randint(0, 1) for _ in range(n + 1)]
    out = []

    def told(a, b):
        return (1 + (team[a] ^ team[b]), a, b)

    if kind == "deep":
        # a long path without union by size; team bits must be summed along all of it
        top = min(n, q // 2)
        out = [told(i + 1, i) for i in range(1, top)]
        out += [(3, 1, rng.randint(1, top)) for _ in range(q - len(out))]
    elif kind == "contra":
        # one known group, then rumours about it, half of them false
        k = min(n, q // 3)
        out = [told(i, rng.randint(1, i - 1)) for i in range(2, k + 1)]
        while len(out) < q:
            out.append((rng.choice([1, 2, 3]), rng.randint(1, k), rng.randint(1, k)))
    elif kind == "rounds":
        # equal groups join level by level, so trees grow several levels deep
        size, top = 1, min(n, 8192)
        while size < top:
            for s in range(1, top - size + 1, 2 * size):
                out.append(told(s + rng.randrange(size), s + size + rng.randrange(size)))
            size *= 2
        while len(out) < q:
            out.append((3, rng.randint(1, top), rng.randint(1, top)))
    else:
        # few joins, many repeats and self rumours, so the number of ways stays huge
        while len(out) < q:
            a, b = rng.randint(1, 40), rng.randint(1, 40)
            out.append(rng.choice([told(a, b), (3, a, b), (2, a, a), (1, b, b)]))
    out = out[:q]
    print(n, len(out))
    for e in out:
        print(*e)
    sys.exit()

print(n, q)
team = [rng.randint(0, 1) for _ in range(n + 1)]
for i in range(q):
    if kind == "chain":
        if i + 2 <= n and i < q - 100:
            print(rng.choice([1, 2]), i + 1, i + 2)
        else:
            print(3, 1, rng.randint(1, min(n, q)))
        continue
    t = rng.choice([1, 2, 3])
    a, b = rng.randint(1, n), rng.randint(1, n)
    if kind == "true" and t != 3:
        t = 1 + (team[a] ^ team[b])
    print(t, a, b)
