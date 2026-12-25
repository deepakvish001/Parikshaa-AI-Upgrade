import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, n, m, q = A[1], A[2], A[3], A[4]
top = 10000


def val():
    if kind == "two":
        return rng.choice([5, 6])
    if kind == "same":
        return rng.choice([7, 7, 7, 8])
    if kind == "border":
        return rng.choice([1, 99, 100, 101, 199, 200, 9999, 10000])
    if kind in ("small", "busy"):
        return rng.randint(1, 6)
    return rng.randint(1, top)


hubs = [1, 2] if n > 2 and kind in ("twohub", "two", "border") else [1]
if kind == "pairhub":
    hubs = [n]


def road():
    if kind in ("hub", "pairhub", "twohub", "border", "two"):
        a = rng.choice(hubs)
        b = rng.randint(1, n)
        if kind == "twohub" and rng.random() < 0.3:
            a, b = 1, 2
    elif kind == "busy":
        a, b = rng.randint(1, min(n, 5)), rng.randint(1, min(n, 5))
    elif kind == "repeat":
        a, b = rng.randint(1, 4 if n >= 4 else n), rng.randint(1, 4 if n >= 4 else n)
    elif kind == "clique":
        k = min(n, 200)
        a, b = rng.randint(1, k), rng.randint(1, k)
    else:
        a, b = rng.randint(1, n), rng.randint(1, n)
    if a == b:
        b = a % n + 1
    return (b, a) if rng.random() < 0.5 else (a, b)


print(n, m, q)
print(*[val() for _ in range(n)])
for _ in range(m):
    print(*road())
busy = min(n, 5 if kind == "busy" else 200)
for i in range(q):
    if kind in ("hub", "pairhub", "twohub", "border", "two"):
        v = rng.choice(hubs) if rng.random() < (0.97 if m > 1000 else 0.5) else rng.randint(1, n)
    elif kind in ("busy", "clique"):
        v = rng.randint(1, busy)
    else:
        v = rng.randint(1, n)
    w = val()
    if kind in ("hub", "pairhub", "twohub") and i % 2:
        w = rng.choice([1, top])
    print(v, w)
