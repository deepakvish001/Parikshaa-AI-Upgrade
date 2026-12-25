import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind, mode = A[1], A[2], A[3], A[4]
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
print(n, q)
e = tree(n, kind)
for a, b in e:
    print(a, b)
deg = [0] * (n + 1)
for a, b in e:
    deg[a] += 1
    deg[b] += 1
leaves = [i for i in range(1, n + 1) if deg[i] <= 1]
events = []
fitted = []
for j in range(q):
    t = rng.choice((1, 1, 2, 3, 3))
    if mode == "asks":
        t = 1 if j < q // 2 else 3
    if j == q - 1:
        t = 3
    at = rng.randint(1, n)
    if mode == "same" and t != 3:
        at = leaves[rng.randrange(min(3, len(leaves)))]
    if mode == "asks" and t == 3:
        at = rng.choice(leaves)
    if t == 2 and fitted and rng.random() < 0.7:
        at = rng.choice(fitted)
    if t == 1:
        fitted.append(at)
        if mode == "far":
            reach = rng.randint(n // 2, n)
        elif mode == "near":
            reach = rng.randint(0, 2)
        elif mode == "asks":
            reach = rng.choice((n, n // 2, rng.randint(0, n)))
        else:
            reach = rng.randint(0, min(n, max(1, rng.choice((2, 5, n)))))
        events.append("1 %d %d" % (at, reach))
    else:
        events.append("%d %d" % (t, at))
print("\n".join(events))
