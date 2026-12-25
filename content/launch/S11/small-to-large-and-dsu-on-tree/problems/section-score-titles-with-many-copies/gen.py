import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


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


n, kind, shape = A[1], A[2], A[3]


def tree(n, shape):
    if shape == "broom":
        half = n // 2
        return [i - 1 for i in range(2, half + 1)] + [half] * (n - max(half, 1))
    if shape == "comb":
        return [max(1, i - 2 if i % 2 == 1 else i - 1) for i in range(2, n + 1)]
    if shape == "twoarms":
        return [max(1, i - 2) for i in range(2, n + 1)]
    return parents(n, shape)


root = max(2, int(n**0.5))
if kind == "distinct":
    titles = rng.sample(range(1, 10**5 + 1), n)
    copies = [10**9 - rng.randint(0, 100) for _ in range(n)]
elif kind == "ones":
    titles = [rng.randint(1, root) for _ in range(n)]
    copies = [1] * n
elif kind == "few":
    titles = [rng.randint(1, 3) for _ in range(n)]
    copies = [rng.randint(1, 3) for _ in range(n)]
elif kind == "mid":
    titles = [rng.randint(1, root + 2) for _ in range(n)]
    copies = [rng.randint(1, 4) for _ in range(n)]
elif kind == "one":
    titles = [99999] * n
    copies = [10**9] * n
elif kind == "huge":
    titles = [1 + (i % 5) for i in range(n)]
    rng.shuffle(titles)
    copies = [10**9 - rng.randint(0, 3) for _ in range(n)]
elif kind == "square":
    titles = [1 + (i % root) for i in range(n)]
    copies = [1] * n
elif kind == "tight":
    titles = rng.sample(range(1, n + 1), n)
    copies = [rng.randint(1, max(2, n // 2)) for _ in range(n)]
elif kind == "pairs":
    titles = [1 + rng.randrange(max(1, n // 2)) for _ in range(n)]
    copies = [rng.randint(1, root) for _ in range(n)]
elif kind == "late":
    titles = [1 + (i % max(1, n // 2)) for i in range(n)]
    copies = [1] * (n // 2) + [rng.randint(n, 10**6) for _ in range(n - n // 2)]
else:
    raise ValueError(kind)
print(n)
if n > 1:
    print(*tree(n, shape))
print(*titles)
print(*copies)
