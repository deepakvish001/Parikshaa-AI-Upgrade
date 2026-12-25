import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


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


n, shape, mode = A[1], A[2], A[3]
if shape == "broom":
    up = [i - 1 if i <= n // 2 else n // 2 for i in range(2, n + 1)]
elif shape == "comb":
    up = [i - 1 if i <= (n + 1) // 2 else i - (n + 1) // 2 for i in range(2, n + 1)]
else:
    up = parents(n, shape)
if mode == "max":
    people = [1000000] * n
elif mode == "zero":
    people = [0] * n
elif mode == "one":
    people = [1] * n
elif mode == "sparse":
    people = [0] * n
    people[n - 1] = 1000000
    people[0] = 999999
elif mode == "small":
    people = arr(n, 0, 3)
else:
    people = arr(n, 0, 1000000)
print(n)
print(*people)
if n > 1:
    print(*up)
