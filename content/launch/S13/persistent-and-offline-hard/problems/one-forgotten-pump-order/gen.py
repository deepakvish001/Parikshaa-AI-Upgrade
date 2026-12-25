import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, kind, H = A[1:5]
h = arr(n, 0, H)
orders = []


def ends(longest):
    l = rng.randint(1, n)
    return l, min(n, l + rng.randint(0, longest - 1))


if kind == "short":
    orders = [(rng.randint(1, 2), *ends(max(1, n // 50 + 2)), rng.randint(0, H)) for _ in range(q)]
elif kind == "whole":
    orders = [(rng.randint(1, 2), 1, n, rng.randint(0, H)) for _ in range(q)]
elif kind == "close":
    # fills rise and drains fall: every order still matters for a moment
    for i in range(q):
        part = i * (H // 2) // q
        orders.append((1, 1, n, part) if i % 2 else (2, 1, n, H - part))
elif kind == "open":
    # fills fall and drains rise: the first ones are the strongest
    for i in range(q):
        part = (q - i) * (H // 2) // q
        orders.append((1, *ends(n), part) if i % 2 else (2, *ends(n), H - part))
elif kind == "pair":
    # dry wells: a high fill and then a lower drain, both matter
    h = arr(n, 0, max(1, H // 10))
    for i in range(q):
        l, r = ends(max(2, n // 3))
        orders.append((1, l, r, rng.randint(H // 2, H)) if i % 2 == 0 else (2, l, r, rng.randint(H // 5, H // 2 + 1)))
elif kind == "full":
    h = [H] * n
    orders = [(2 if rng.random() < 0.01 else 1, *ends(n), H) for _ in range(q)]
elif kind == "dry":
    h = [0] * n
    orders = [(rng.randint(1, 2), *ends(n), 0 if rng.random() < 0.5 else rng.randint(0, H)) for _ in range(q)]
elif kind == "twins":
    # each order comes twice, so forgetting one copy changes little
    while len(orders) < q:
        one = (rng.randint(1, 2), *ends(max(1, n // 2)), rng.randint(0, H))
        orders += [one, one]
    orders = orders[:q]
elif kind == "nested":
    # all ranges share the middle, so many orders lie on one well
    for i in range(q):
        l = rng.randint(1, (n + 1) // 2)
        orders.append((rng.randint(1, 2), l, rng.randint((n + 1) // 2, n), rng.randint(0, H)))
elif kind == "swing":
    # strong fills and strong drains in turn
    for i in range(q):
        orders.append((1, *ends(n), rng.randint(H - H // 10, H)) if i % 2 else (2, *ends(n), rng.randint(0, H // 10)))
else:
    orders = [(rng.randint(1, 2), *ends(n), rng.randint(0, H)) for _ in range(q)]
print(n, q)
print(*h)
for o in orders:
    print(*o)
