import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, marks, budget = A[1], A[2], A[3], A[4]
def tree(n, kind):
    e = []
    for i in range(2, n + 1):
        if kind == "path":
            p = i - 1
        elif kind == "star":
            p = 1
        elif kind == "binary":
            p = i // 2
        elif kind == "deep":
            p = rng.randint(max(1, i - 3), i - 1)
        elif kind == "broom":
            p = i - 1 if i <= n // 2 else n // 2
        elif kind == "spider":
            k = max(1, int(n ** 0.5))
            p = i - k if i - k >= 1 else 1
        elif kind == "cater":
            p = i - 1 if i <= n // 2 else rng.randint(1, max(1, n // 2))
        elif kind == "twostar":
            p = 1 if i == 2 else 1 + i % 2
        else:
            p = rng.randint(1, i - 1)
        e.append((p, i))
    name = list(range(1, n + 1))
    rng.shuffle(name)
    rng.shuffle(e)
    out = []
    for a, b in e:
        if rng.random() < 0.5:
            a, b = b, a
        out.append((name[a - 1], name[b - 1]))
    return out
if budget == "zero":
    k = 0
elif budget == "one":
    k = min(1, n)
elif budget == "few":
    k = rng.randint(0, min(n, 3))
elif budget == "half":
    k = n // 2
elif budget == "all":
    k = n
else:
    k = rng.randint(0, n)
print(n, k)
top = 5 if n <= 100 else 10000
for i, (a, b) in enumerate(tree(n, kind)):
    w = 10000 if marks == "allbig" else (rng.randint(1, 3) if marks == "ties" else rng.randint(1, top))
    if marks == "none":
        o = 0
    elif marks in ("every", "allbig"):
        o = 1
    elif marks == "rare":
        o = 1 if rng.random() < 0.02 else 0
    elif marks == "cheap":
        o = rng.randint(0, 1)
        w = rng.randint(top // 2 + 1, top) if o else rng.randint(1, max(1, top // 10))
    else:
        o = rng.randint(0, 1)
    print(a, b, w, o)
