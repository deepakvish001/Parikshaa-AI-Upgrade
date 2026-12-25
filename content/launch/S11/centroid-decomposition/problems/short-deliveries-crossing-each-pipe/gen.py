import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, mode, budget = A[1], A[2], A[3], A[4]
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
lines = []
for a, b in tree(n, kind):
    if mode == "unit":
        w = 1
    elif mode == "small":
        w = rng.randint(1, 4)
    elif mode == "heavy":
        w = 10000
    else:
        w = rng.randint(1, 10000)
    lines.append((a, b, w))
total = sum(w for a, b, w in lines)
if budget == "all":
    k = 10**9
elif budget == "one":
    k = 1
elif budget == "one_pipe":
    k = max(w for a, b, w in lines)
elif budget == "few":
    k = rng.randint(1, 12)
elif budget == "half":
    k = max(1, n // 2)
elif budget == "mid":
    k = max(1, min(10**9, total // 20))
else:
    k = rng.randint(1, max(1, min(10**9, total // 2)))
print(n, k)
for a, b, w in lines:
    print(a, b, w)
