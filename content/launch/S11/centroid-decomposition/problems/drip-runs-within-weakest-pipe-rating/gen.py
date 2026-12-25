import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, mode = A[1], A[2], A[3]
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
print(n)
for i, (a, b) in enumerate(tree(n, kind)):
    f = rng.randint(1, 4)
    if mode == "allsafe":
        f, r = 1, 10**9
    elif mode == "nonesafe":
        f = rng.randint(2, 10000)
        r = f - 1
    elif mode == "small":
        r = rng.randint(1, 12)
    elif mode == "equal":
        f, r = 1, max(1, n // 2)
    elif mode == "weak":
        r = 10**9 if rng.random() < 0.9 else rng.randint(1, 30)
    elif mode == "big":
        f = rng.randint(1, 10000)
        r = rng.randint(1, 5000 * 60)
    else:
        f = rng.randint(1, 10000)
        r = 10**9
    print(a, b, f, r)
