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


n, m, k, kinds, kind = A[1], A[2], A[3], A[4], A[5]
# Args: seed n m k kinds kind
# kind: random | tree | line (long path, art in the middle and at room 2)
#       side (art at the tips of side branches, walk back) | rare (only the top kind numbers occur)
#       past (the art lies beyond the exit) | greedy (nearest new kind first is wrong)
#       repeat (many near rooms show one kind; counting rooms instead of kinds is wrong)
def finish(total, e, art, start, end):
    others = [x for x in range(total) if x not in (start, end)]
    rng.shuffle(others)
    lab = {start: 1, end: total}
    for i, x in enumerate(others):
        lab[x] = i + 2
    a = [0] * total
    for x, v in art.items():
        a[lab[x] - 1] = v
    e = [(lab[u], lab[v]) for u, v in e]
    rng.shuffle(e)
    return e, a


def chain(e, frm, length, fresh):
    for _ in range(length):
        e.append((frm, fresh[0]))
        frm = fresh[0]
        fresh[0] += 1
    return frm


if kind in ("side", "past", "greedy", "repeat"):
    e, art, fresh = [], {}, [1]
    if kind == "side":
        nodes = [0]
        for _ in range(n // 2):
            nodes.append(chain(e, nodes[-1], 1, fresh))
        end = nodes[-1]
        for x in range(1, kinds + 1):
            art[chain(e, rng.choice(nodes[1:-1]), rng.randint(2, 40), fresh)] = x
    elif kind == "past":
        end = chain(e, 0, rng.randint(2, 9), fresh)
        cur = end
        for x in range(1, kinds + 1):
            cur = chain(e, cur, rng.randint(1, (n - 20) // kinds), fresh)
            art[cur] = x
    elif kind == "greedy":
        d = rng.randint(5, 60)
        art[chain(e, 0, d, fresh)] = 1
        cur = chain(e, 0, d + rng.randint(1, 4), fresh)
        art[cur] = 2
        for x in range(3, kinds + 1):
            cur = chain(e, cur, 1, fresh)
            art[cur] = x
        end = 0
        end = chain(e, 0, 1, fresh)
    else:
        for _ in range(n // 4):
            art[chain(e, 0, 1, fresh)] = 1
        cur = 0
        for x in range(2, kinds + 1):
            cur = chain(e, cur, rng.randint(3, 30), fresh)
            art[cur] = x
        end = chain(e, 0, 1, fresh)
    while fresh[0] < n:
        chain(e, rng.randrange(fresh[0]), 1, fresh)
    e, art = finish(fresh[0], e, art, 0, end)
    n = fresh[0]
elif kind == "rare":
    e = edges(n, n + n // 5, True, False)
    art = [rng.randint(9 - kinds, 8) if rng.random() < 0.02 else 0 for _ in range(n)]
elif kind == "random":
    m = min(m, n * (n - 1) // 2)
    e = edges(n, m, False, False) if n > 1 else []
    art = [rng.randint(0, kinds) for _ in range(n)]
elif kind == "tree":
    e = edges(n, n - 1, True, False) if n > 1 else []
    art = [rng.randint(0, kinds) if rng.random() < 0.3 else 0 for _ in range(n)]
else:
    e = [(i, i + 1) for i in range(n - 1, 0, -1)]
    art = [0] * n
    for x in range(1, kinds + 1):
        art[n // 2 + x] = x
    art[1] = 1
print(n, len(e), k)
print(*art)
for a, b in e:
    print(a, b)
