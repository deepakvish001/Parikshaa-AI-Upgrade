import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


kind = A[1]
edges_list = []
def add(a, b, c):
    edges_list.append((a, b, c))
if kind == "small":
    n = rng.randint(2, 7)
    top = rng.choice([1, 3, 50])
    for _ in range(rng.randint(1, 11)):
        a, b = rng.sample(range(1, n + 1), 2)
        add(a, b, rng.randint(1, top))
else:
    n = 30000
    p = perm(n)
    if kind == "path":
        for i in range(n - 1):
            add(p[i], p[i + 1], 10**9 - i)
        add(p[0], p[2], 1)
    elif kind == "random":
        for _ in range(30000):
            a, b = rng.sample(range(1, n + 1), 2)
            add(a, b, rng.randint(1, 10**9))
    elif kind == "dense":
        n = 3000
        for _ in range(30000):
            a, b = rng.sample(range(1, n + 1), 2)
            add(a, b, rng.randint(10**9 - 1000, 10**9))
    elif kind == "triangles":
        for s in range(0, 30000 - 2, 4):
            a, b, c = p[s], p[s + 1], p[s + 2]
            add(a, b, 10**9)
            add(b, c, 10**9)
            add(c, a, 10**9)
            if len(edges_list) < 29999:
                add(c, p[s + 3], rng.randint(1, 1000))
                add(p[s + 3], p[(s + 4) % n], rng.randint(10**8, 10**9))
        edges_list = edges_list[:30000]
    elif kind == "squares":
        for s in range(0, 24000, 4):
            q = p[s:s + 4]
            for i in range(4):
                add(q[i], q[(i + 1) % 4], 10**9 - i)
            add(q[0], q[2], 5)
    else:
        for i in range(1, n):
            add(p[0], p[i], 10**9)
        add(p[1], p[2], 10**9)
    rng.shuffle(edges_list)
print(n, len(edges_list))
for x in edges_list:
    print(*x)
