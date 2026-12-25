import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, n, m, C = A[1], A[2], A[3], A[4]
rs = []
if kind == "rand":
    budget = 60000
    for i in range(m):
        size = min(n, rng.choice([1, 2, 2, 2, 3, 3, 4]), budget - (m - i - 1))
        size = max(1, size)
        budget -= size
        rs.append((rng.randint(1, C), rng.sample(range(1, n + 1), size)))
elif kind == "line":
    order = [1] + rng.sample(range(2, n), n - 2) + [n]
    c = 0
    for i in range(n - 1):
        c = c % C + 1
        rs.append((c, [order[i], order[i + 1]]))
    rng.shuffle(rs)
elif kind == "broken":
    order = [1] + rng.sample(range(2, n), n - 2) + [n]
    for i in range(n - 1):
        c = 1 + i % 2
        if i == n - 2:
            c = 1 + (i - 1) % 2
        rs.append((c, [order[i], order[i + 1]]))
elif kind == "detour":
    # a short way brings company 1 to the hub, a longer way brings company 2; the exit is company 1
    L = max(2, (n - 4) // 2)
    hub = n - 1
    prev = 1
    for i in range(L):
        rs.append((3 + i % 2, [prev, 2 + i]))
        prev = 2 + i
    rs.append((1, [1, hub]))
    rs.append((1, [1, hub]))
    rs.append((2, [prev, hub]))
    rs.append((1, [hub, n]))
    rng.shuffle(rs)
elif kind == "hub":
    for i in range(m - 1):
        rs.append((i + 1, [1, 2]))
    if n > 2:
        rs.append((1, list(range(3, min(n + 1, 2003)))))
elif kind == "hubexit":
    for i in range(m - 2):
        rs.append((5, [1, 2]))
    rs.append((6, [2, 3]))
    rs.append((5, [3, n]))
elif kind == "one":
    rs.append((rng.randint(1, C), list(range(1, n + 1))))
print(n, len(rs))
for c, stops in rs:
    print(c, len(stops), *stops)
