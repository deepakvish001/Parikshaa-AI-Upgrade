import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, mode, start = A[1], A[2], A[3], A[4]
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
if start == "zero":
    s = 0
elif start == "huge":
    s = 10**9
elif start == "big":
    s = rng.randint(0, 100000)
else:
    s = rng.randint(0, 6)
print(n, s)
for a, b in tree(n, kind):
    if mode == "small":
        w = rng.randint(-4, 4)
    elif mode == "gain":
        w = rng.randint(0, 10000)
    elif mode == "loss":
        w = -rng.randint(1, 10000)
    elif mode == "zero":
        w = 0
    elif mode == "swing":
        w = rng.choice([-5, 5, -4, 4])
    elif mode == "drift":
        w = rng.randint(-10000, 9000)
    else:
        w = rng.randint(-10000, 10000)
    print(a, b, w)
