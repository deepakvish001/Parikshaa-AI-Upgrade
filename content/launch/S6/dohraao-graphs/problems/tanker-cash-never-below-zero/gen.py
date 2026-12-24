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


n, m, c, top, kind = A[1], A[2], A[3], A[4], A[5]
print_list = []
if kind == "slow":
    # a loop that gains one rupee per round
    print_list = [(1, 2, top), (2, 1, 1 - top), (1, n, 0)]
else:
    for u, v in edges(n, m, False, True):
        if kind == "spend":
            w = rng.randint(-top, top // 6)
        elif kind == "dag":
            u, v = min(u, v), max(u, v)
            w = rng.randint(-top, top)
        else:
            w = rng.randint(-top, top)
        print_list.append((u, v, w))
print(n, len(print_list), c)
for u, v, w in print_list:
    print(u, v, w)
