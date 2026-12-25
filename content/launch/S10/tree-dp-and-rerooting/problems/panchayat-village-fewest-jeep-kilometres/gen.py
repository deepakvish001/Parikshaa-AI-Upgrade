import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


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


def tree(n, kind):
    if kind == "spider":
        p = [1 if i % 2 == 0 else i - 1 for i in range(2, n + 1)]
    elif kind == "broom":
        half = max(1, n // 2)
        p = [i - 1 if i <= half else half for i in range(2, n + 1)]
    elif kind == "caterpillar":
        half = max(1, n // 2)
        p = [i - 1 if i <= half else rng.randint(1, half) for i in range(2, n + 1)]
    elif kind == "twostars":
        p = [1 if i <= max(2, n // 2) else 2 for i in range(2, n + 1)]
    else:
        p = parents(n, kind)
    lab = perm(n)
    out = []
    for i, u in enumerate(p):
        a, b = lab[i + 1], lab[u - 1]
        if rng.random() < 0.5:
            a, b = b, a
        out.append((a, b))
    rng.shuffle(out)
    return out, lab
n, kind = A[1], A[2]
big = kind.endswith("+")
kind = kind.rstrip("+")
style = A[3]
if style == "big":
    k, people, lens = 1, [100] * n, lambda: 1000
elif style == "huge-jeep":
    k, people, lens = 10**6, arr(n, 0, 100), lambda: rng.randint(1, 1000)
elif style == "sparse":
    k, people, lens = rng.randint(1, 5), [0] * n, lambda: rng.randint(1, 3)
    for _ in range(max(1, n // 7)):
        people[rng.randrange(n)] = rng.randint(1, 4)
elif style == "tiny":
    k, people, lens = rng.randint(1, 4), arr(n, 0, 3), lambda: rng.randint(1, 2)
elif style == "heavy":
    k, people, lens = rng.choice([7, 30, 99, 101, 250]), arr(n, 0, 100), lambda: rng.randint(1, 1000)
else:
    k, people, lens = 1, arr(n, 0, 100), lambda: rng.randint(900, 1000)
out, lab = tree(n, kind)
print(n, k)
print(*people)
for a, b in out:
    print(a, b, lens())
