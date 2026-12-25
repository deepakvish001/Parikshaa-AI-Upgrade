import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


def parents(n, kind="random"):
    # parent of node 2..n (node 1 is the root), every parent smaller than its child
    if kind == "path":
        return list(range(1, n))
    if kind == "star":
        return [1] * (n - 1)
    if kind == "binary":
        return [i // 2 for i in range(2, n + 1)]
    if kind == "deep":
        return [rng.randint(max(1, i - 3), i - 1) for i in range(2, n + 1)]
    return [rng.randint(1, i - 1) for i in range(2, n + 1)]


n, m, kind = A[1:4]
E = []
if kind == "ring":
    E = [(i, i % n + 1) for i in range(1, n + 1)]
elif kind == "bows":
    v = 1
    while v + 3 <= n:
        E += [(v, v + 1), (v + 1, v + 2), (v, v + 2), (v + 2, v + 3)]
        v += 3
elif kind == "islands":
    v = 1
    while v + 3 <= n:
        size = rng.randint(3, 4)
        E += [(v + i, v + (i + 1) % size) for i in range(size)]
        v += size
elif kind == "two":
    h = n // 2
    seen = set()
    while len(seen) < min(m, h * (n - h)):
        seen.add((rng.randint(1, h), rng.randint(h + 1, n)))
    E = sorted(seen)
elif kind == "ladder":
    h = n // 2
    E = [(i, i + 1) for i in range(1, h)] + [(h + i, h + i + 1) for i in range(1, h)]
    E += [(i, h + i) for i in range(1, h + 1)]
    E = E[:m - 1] + [(1, h + 2)]
elif kind == "tree":
    E = [(u, i + 2) for i, u in enumerate(parents(n, "random"))]
else:
    m = min(m, n * (n - 1) // 2)
    seen = set()
    while len(seen) < m:
        u, v = rng.randint(1, n), rng.randint(1, n)
        if u != v:
            seen.add((min(u, v), max(u, v)))
    E = sorted(seen)
E = [e if rng.randint(0, 1) else e[::-1] for e in dict.fromkeys(E)]
if A[0] % 3:
    rng.shuffle(E)
if A[0] % 2:
    p = perm(n)
    E = [(p[u - 1], p[v - 1]) for u, v in E]
print(n, len(E))
for e in E:
    print(*e)
print("".join("1" if rng.randint(1, 10) <= (9 if A[0] % 5 == 0 else 5) else "0" for _ in E))
