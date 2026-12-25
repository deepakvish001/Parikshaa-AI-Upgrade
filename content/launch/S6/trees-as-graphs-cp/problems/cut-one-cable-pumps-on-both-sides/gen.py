import random
import sys

# Args: seed n kind top chance [two|one]; kinds add broom, spider. top 1 gives many equal differences.
# two: exactly two pump rooms; one: exactly one pump room (no cut is allowed).
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


def parents(n, kind="random"):
    # parent of node 2..n (node 1 is the root), every parent smaller than its child
    if kind == "path":
        return list(range(1, n))
    if kind == "broom":
        return [i - 1 if i <= n // 2 else max(1, n // 2) for i in range(2, n + 1)]
    if kind == "spider":
        k = max(1, int(n ** 0.5))
        return [i - k if i > k + 1 else 1 for i in range(2, n + 1)]
    if kind == "star":
        return [1] * (n - 1)
    if kind == "binary":
        return [i // 2 for i in range(2, n + 1)]
    if kind == "deep":
        return [rng.randint(max(1, i - 3), i - 1) for i in range(2, n + 1)]
    return [rng.randint(1, i - 1) for i in range(2, n + 1)]


def tree(n, kind):
    p = parents(n, kind) if n > 1 else []
    lab = list(range(1, n + 1))
    rng.shuffle(lab)
    E = []
    for i, q in enumerate(p):
        e = [lab[q - 1], lab[i + 1]]
        rng.shuffle(e)
        E.append(e)
    rng.shuffle(E)
    return E
n, kind, top, chance = A[1], A[2], A[3], A[4]
print(n)
print(*arr(n, 1, top))
mode = A[5] if len(A) > 5 else ""
if mode:
    rooms = set(rng.sample(range(n), 2 if mode == "two" else 1))
    print(*[1 if i in rooms else 0 for i in range(n)])
else:
    print(*[1 if rng.randint(1, 100) <= chance else 0 for _ in range(n)])
for e in tree(n, kind):
    print(*e)
