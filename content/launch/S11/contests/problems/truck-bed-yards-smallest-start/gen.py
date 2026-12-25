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
small = kind.startswith("s")
shape = kind[1:] if small else kind
top = 6 if small else 100000
amp = 4 if small else 1000
if shape == "broom":
    up = [i - 1 if i <= n // 2 else n // 2 for i in range(2, n + 1)]
elif shape == "cater":
    up = [i - 2 if i % 2 == 1 else i - 1 for i in range(2, n + 1)]
    up = [max(1, p) for p in up]
elif shape in ("path", "star", "binary", "random", "deep"):
    up = parents(n, shape) if n > 1 else []
else:
    up = [rng.randint(1, i - 1) for i in range(2, n + 1)]
label = list(range(1, n + 1))
if shape not in ("path", "cater"):
    rest = label[1:]
    rng.shuffle(rest)
    label = [1] + rest
a = [rng.randint(-amp, amp) for _ in range(n)]
h = [rng.randint(0, top) for _ in range(n)]
if shape in ("path", "cater", "binary") and not small:
    h = [rng.randint(90000, 100000) for _ in range(n)]
print(n, q)
print(*a)
print(*h)
for i, p in enumerate(up):
    print(label[p - 1], label[i + 1])
for j in range(q):
    if rng.random() < (0.3 if small else 0.15):
        print(1, rng.randint(1, n), rng.randint(-amp, amp), rng.randint(0, top))
    else:
        u, v = rng.randint(1, n), rng.randint(1, n)
        if not small and shape in ("path", "cater", "broom"):
            u = rng.randint(1, max(1, n // 20))
            v = n - rng.randint(0, n // 20)
            if rng.random() < 0.5:
                u, v = v, u
        t = rng.randint(0, top)
        if not small and rng.random() < 0.5:
            t = rng.randint(0, 3000)
        print(2, u, v, t)
