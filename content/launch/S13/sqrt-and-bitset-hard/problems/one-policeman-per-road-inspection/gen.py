import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, m, q, kind, odd, ask, top = A[1], A[2], A[3], A[4], A[5], A[6], A[7]
# odd: how many roads may join two crossings of the same side
p = perm(n)
half = max(1, n // 2)
left, right = p[:half], p[half:]
roads = []
for i in range(m):
    if kind == "line":
        a, b = p[i % (n - 1)], p[i % (n - 1) + 1]
    elif kind == "ladder":
        c = i % (n - 1)
        a, b = p[c], p[c + 3 if c + 3 < n and rng.random() < 0.4 else c + 1]
    elif kind == "star":
        a, b = p[0], rng.choice(p[1:])
    elif kind == "pairs":
        c = rng.randrange(n // 2)
        a, b = left[c], right[c]
    elif kind == "any":
        a, b = rng.sample(p, 2)
    elif kind == "merge":
        # small groups first, then roads between the groups
        a = rng.randrange(half)
        b = min(len(right) - 1, a // 4 * 4 + rng.randrange(4)) if i < m // 2 else rng.randrange(len(right))
        a, b = left[a], right[b]
    else:
        a, b = rng.choice(left), rng.choice(right)
    roads.append((a, b) if rng.random() < 0.5 else (b, a))
if n > 2:
    for _ in range(odd):
        side = left if len(left) > 1 else right
        roads[rng.randrange(m)] = tuple(rng.sample(side, 2))
print(n, m, q)
if top < 0:
    print(*[-top] * n)
else:
    print(*arr(n, 1, top))
for a, b in roads:
    print(a, b)
for _ in range(q):
    if ask == "long":
        l, r = rng.randint(1, max(1, m // 12)), m - rng.randint(0, m // 12)
        r = max(l, r)
    elif ask == "middle":
        l, r = rng.randint(1, max(1, m // 2)), rng.randint(max(1, m // 2), m)
    elif ask == "short":
        l = rng.randint(1, m)
        r = min(m, l + rng.randint(0, 5 + m // 100))
    elif ask == "same":
        l, r = 1, m
    else:
        l, r = sorted((rng.randint(1, m), rng.randint(1, m)))
    print(l, r)
