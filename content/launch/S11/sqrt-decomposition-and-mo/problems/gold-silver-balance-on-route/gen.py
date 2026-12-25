import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind, n, q = A[1], A[2], A[3]
label = list(range(2, n + 1))
if kind not in ("ordered",):
    rng.shuffle(label)
label = [1] + label
up = [0] * (n + 1)
for i in range(1, n):
    if kind in ("path", "pathgs", "pathwide"):
        j = i - 1
    elif kind == "star":
        j = 0
    elif kind in ("deep", "ordered"):
        j = rng.randint(max(0, i - 3), i - 1)
    elif kind == "comb":
        j = i - 1 if i < n // 2 else rng.randrange(n // 2)
    elif kind == "binary":
        j = (i - 1) // 2
    else:
        j = rng.randrange(i)
    up[label[i]] = label[j]
if kind == "gold":
    year = arr(n, 1, min(n, 3))
    metal = "G" * n
elif kind in ("pathwide",):
    year = [rng.randint(1, n) for _ in range(n)]
    metal = "".join(rng.choice("GS") for _ in range(n))
elif kind == "pathgs":
    year = [0] * n
    metal = [""] * n
    for i in range(n):
        x = label[i] - 1
        year[x] = min(n, min(i, n - 1 - i) + 1)
        metal[x] = "G" if i < n // 2 else "S"
    metal = "".join(metal)
else:
    year = arr(n, 1, min(n, rng.choice([1, 2, 3, max(1, n // 4)])))
    metal = "".join(rng.choice("GS") for _ in range(n))
print(n, q)
print(*year)
print(metal)
if n > 1:
    print(*up[2:])
for i in range(q):
    if kind in ("path", "pathgs", "pathwide", "comb") and n > 100:
        a = label[rng.randrange(n // 10)]
        b = label[rng.randrange(n - n // 10, n)]
        if i % 2:
            a, b = b, a
    else:
        a = rng.randint(1, n)
        b = a if rng.random() < 0.1 else rng.randint(1, n)
    print(a, b)
