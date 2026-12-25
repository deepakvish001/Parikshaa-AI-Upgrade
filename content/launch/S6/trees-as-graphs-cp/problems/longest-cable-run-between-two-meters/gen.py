import random
import sys

# Args: seed n kind top share [decoy]; kinds add broom, spider. share 0 gives exactly two meter boxes.
# decoy: a long heavy line with no meter box hangs off the part that has them.
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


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
n, kind, top, share = A[1], A[2], A[3], A[4]
mode = A[5] if len(A) > 5 else ""
k = max(2, n * share // 100)
if mode == "decoy":
    h = n // 2
    lab = list(range(1, n + 1))
    rng.shuffle(lab)
    p = parents(h, kind) + [1] + list(range(h + 1, n))
    E = [[lab[q - 1], lab[i + 1], rng.randint(1, max(1, top // 10)) if i + 2 <= h else top] for i, q in enumerate(p)]
    rng.shuffle(E)
    k = min(k, h)
    print(n, k)
    print(*[lab[i] for i in rng.sample(range(h), k)])
    for e in E:
        print(*e)
else:
    print(n, k)
    print(*rng.sample(range(1, n + 1), k))
    for e in tree(n, kind):
        print(*e, rng.randint(1, top))
