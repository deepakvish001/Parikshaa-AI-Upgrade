import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def edges(n, m, connected=False, directed=False):
    # m different edges on nodes 1..n, no self loops
    seen, out = set(), []
    if connected:
        p = list(range(1, n + 1))
        rng.shuffle(p)
        for i in range(1, n):
            u, v = p[i], p[rng.randint(0, i - 1)]
            seen.add((u, v) if directed else (min(u, v), max(u, v)))
            out.append((u, v))
    top = n * (n - 1) if directed else n * (n - 1) // 2
    m = min(m, top)
    while len(out) < m:
        u, v = rng.randint(1, n), rng.randint(1, n)
        key = (u, v) if directed else (min(u, v), max(u, v))
        if u == v or key in seen:
            continue
        seen.add(key)
        out.append((u, v))
    rng.shuffle(out)
    return out


n, m, kind = A[1], A[2], A[3]
# Args: seed n m kind   (m is used by random only)
# kind: random | tree | line | diamonds
#       ears (dead ends and longer side ways along one shortest walk)
#       twin (two walks of equal length that meet only now and then)
#       cut (room n cannot be reached)
if kind in ("ears", "twin", "cut"):
    order = [1] + rng.sample(range(2, n), n - 2) + [n]
    e = []
    if kind == "ears":
        spine = n // 3
        path = order[: spine - 1] + [n]
        rest = order[spine - 1 : -1]
        e = list(zip(path, path[1:]))
        k = 0
        while k < len(rest):
            i = rng.randrange(len(path) - 3)
            take = rest[k : k + rng.randint(2, 6)]
            k += len(take)
            walk = [path[i]] + take
            e += list(zip(walk, walk[1:]))
            j = i + rng.randint(1, 2)
            if len(take) >= 3 and rng.random() < 0.6:
                e.append((take[-1], path[j]))
    elif kind == "twin":
        rest = order[1:-1]
        prev, k = 1, 0
        while len(rest) - k >= 40:
            length = rng.randint(2, 8)
            a = rest[k : k + length]
            b = rest[k + length : k + 2 * length]
            meet = rest[k + 2 * length]
            k += 2 * length + 1
            for side in (a, b):
                walk = [prev] + side + [meet]
                e += list(zip(walk, walk[1:]))
            prev = meet
        walk = [prev] + rest[k:] + [n]
        e += list(zip(walk, walk[1:]))
    else:
        half = order[: n // 2]
        other = order[n // 2 :]
        e = list(zip(half, half[1:])) + list(zip(other, other[1:]))
    rng.shuffle(e)
    e = [(a, b) if rng.randint(0, 1) else (b, a) for a, b in e]
elif kind == "random":
    m = min(m, n * (n - 1) // 2)
    e = edges(n, m, False, False) if n > 1 else []
elif kind == "tree":
    e = edges(n, n - 1, True, False) if n > 1 else []
else:
    order = [1] + rng.sample(range(2, n), n - 2) + [n]
    e = []
    i = 0
    while i < n - 1:
        if kind == "diamonds" and i + 3 < n and rng.random() < 0.6:
            a, b, c, d = order[i:i + 4]
            e += [(a, b), (a, c), (b, d), (c, d)]
            i += 3
        else:
            e.append((order[i], order[i + 1]))
            i += 1
    rng.shuffle(e)
print(n, len(e))
for a, b in e:
    print(a, b)
