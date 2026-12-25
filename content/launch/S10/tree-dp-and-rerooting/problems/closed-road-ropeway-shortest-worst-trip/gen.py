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


n, kind = A[1], A[2]
def shape(n, kind):
    if kind == "path":
        return list(range(1, n))
    if kind == "star":
        return [1] * (n - 1)
    if kind == "spider":
        return [1 if i % 2 == 0 else i - 1 for i in range(2, n + 1)]
    if kind == "broom":
        half = max(1, n // 2)
        return [i - 1 if i <= half else half for i in range(2, n + 1)]
    if kind == "caterpillar":
        half = max(1, n // 2)
        return [i - 1 if i <= half else rng.randint(1, half) for i in range(2, n + 1)]
    if kind == "twostars":
        return [1 if i <= max(2, n // 2) else 2 for i in range(2, n + 1)]
    if kind.startswith("arms"):
        arms = int(kind[4:])
        return [1 if i - 2 < arms else i - arms for i in range(2, n + 1)]
    if kind == "uneven":
        out, ends = [], [1, 1, 1, 1]
        for i in range(2, n + 1):
            k = rng.choice([0, 0, 0, 0, 1, 1, 1, 2, 2, 3])
            out.append(ends[k])
            ends[k] = i
        return out
    if kind == "brooms":
        a = max(2, n // 3)
        out = [i - 1 for i in range(2, a + 1)]
        out += [1 if i % 2 else a for i in range(a + 1, n + 1)]
        return out
    return parents(n, kind)
p = shape(n, kind)
lab = perm(n)
out = []
for i, u in enumerate(p):
    a, b = lab[i + 1], lab[u - 1]
    if rng.random() < 0.5:
        a, b = b, a
    out.append((a, b))
rng.shuffle(out)
print(n)
for a, b in out:
    print(a, b)
