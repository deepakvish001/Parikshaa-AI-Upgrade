import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
links = []
if kind == "small":
    n = rng.randint(2, A[2])
    for _ in range(rng.randint(1, A[3])):
        u, v = rng.sample(range(1, n + 1), 2)
        links.append((rng.randint(1, 2), u, v))
elif kind == "copy":
    n = rng.randint(3, A[2])
    for _ in range(A[3] // 2):
        u, v = rng.sample(range(1, n + 1), 2)
        first = rng.randint(1, 2)
        links.append((first, u, v))
        links.append((3 - first, v, u))
elif kind == "late":
    n = rng.randint(3, A[2])
    for t in (rng.sample([1, 2], 2)):
        order = rng.sample(range(1, n + 1), n)
        for i in range(1, n):
            links.append((t, order[i], order[rng.randrange(i)]))
elif kind == "random":
    n = A[2]
    for _ in range(A[3]):
        u, v = rng.sample(range(1, n + 1), 2)
        links.append((rng.randint(1, 2), u, v))
elif kind in ("chain", "back"):
    n = A[2]
    for i in range(1, n):
        for t in (1, 2):
            links.append((t, i + 1, i) if kind == "chain" else (t, i, i + 1))
elif kind == "doubling":
    n = A[2]
    for t in (1, 2):
        step = 1
        while step < n:
            for i in range(1, n - step + 1, 2 * step):
                links.append((t, i, i + step))
            step *= 2
elif kind == "cross":
    side = A[2]
    n = side * side
    for r in range(side):
        for c in range(side - 1):
            links.append((1, r * side + c + 1, r * side + c + 2))
            links.append((2, c * side + r + 1, (c + 1) * side + r + 1))
print(n, len(links))
for link in links:
    print(*link)
