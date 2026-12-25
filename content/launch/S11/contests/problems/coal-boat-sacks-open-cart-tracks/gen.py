import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
big = 10**9
open_now = []
where = {}
days = []


def toggle(a, b):
    k = (min(a, b), max(a, b))
    if k in where:
        i = where.pop(k)
        last = open_now.pop()
        if last != k:
            open_now[i] = last
            where[last] = i
    else:
        where[k] = len(open_now)
        open_now.append(k)
    if rng.random() < 0.5:
        a, b = b, a
    days.append((a, b))


def pair():
    a = rng.randint(1, n)
    b = rng.randint(1, n - 1)
    return a, b + (b >= a)


if kind in ("path", "star"):
    build = min(n - 1, q * 3 // 4)
    for i in range(2, build + 2):
        toggle(i - 1 if kind == "path" else 1, i)
    while len(days) < q:
        if rng.random() < 0.3:
            toggle(1, 2)
        else:
            toggle(*pair())
elif kind == "far":
    build = min(n - 2, q // 2)
    for i in range(2, build + 2):
        toggle(i, i + 1)
    while len(days) < q:
        toggle(1, 2)
else:
    while len(days) < q:
        if open_now and rng.random() < (0.45 if kind == "churn" else 0.2):
            toggle(*rng.choice(open_now))
        elif kind == "jetty" and rng.random() < 0.4:
            toggle(1, rng.randint(2, n))
        else:
            toggle(*pair())
print(n, q)
for a, b in days:
    c = rng.randint(big - 5, big) if kind in ("path", "star", "far") else rng.randint(0, 9 if q <= 100 else big)
    print(a, b, c)
