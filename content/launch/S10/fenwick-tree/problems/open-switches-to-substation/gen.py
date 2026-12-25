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


n, q, kind = A[1], A[2], A[3]
print(n, q)
if kind in ("path", "deep"):
    up = list(range(1, n))
elif kind == "star":
    up = [1] * (n - 1)
elif kind == "broom":
    up = [i if i < n // 2 else n // 2 for i in range(1, n)]
else:
    up = parents(n, "binary" if kind == "binary" else "random")
print(*up)
for k in range(q):
    ask = k == q - 1 or rng.random() < (0.6 if kind == "deep" else 0.45)
    if kind == "deep":
        v = rng.randint(n - n // 50, n) if ask else rng.randint(2, 1 + n // 20)
    elif kind == "same":
        v = 2 if not ask else rng.randint(1, n)
    else:
        v = rng.randint(1 if ask else 2, n)
    print(2 if ask else 1, v)
