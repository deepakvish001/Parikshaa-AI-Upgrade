import random
import sys

# Args: seed n kind top share [decoy|depot]; kinds add broom, spider. share 100 puts a fault at every joint.
# decoy: a long fault-free line hangs off the faulty part; depot: the depot is itself one of the faults.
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
k = max(1, n * share // 100)
if mode == "decoy":
    # joints 1..h form the faulty part; joints above h are a fault-free line from joint 1
    h = n // 2
    lab = list(range(1, n + 1))
    rng.shuffle(lab)
    p = parents(h, kind) + [1] + list(range(h + 1, n))
    E = [[lab[q - 1], lab[i + 1], rng.randint(1, top) if i + 2 <= h else top] for i, q in enumerate(p)]
    rng.shuffle(E)
    k = min(k, h)
    print(n, lab[rng.randrange(h)], k)
    print(*[lab[i] for i in rng.sample(range(h), k)])
    for e in E:
        print(*e)
else:
    s = rng.randint(1, n)
    faults = rng.sample(range(1, n + 1), k)
    if mode == "depot" and s not in faults:
        faults[0] = s
    print(n, s, k)
    print(*faults)
    for e in tree(n, kind):
        print(*e, rng.randint(1, top))
