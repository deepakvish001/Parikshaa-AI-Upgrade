import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind, c, top = A[1], A[2], A[3], A[4], A[5]
label = list(range(1, n + 1))
rng.shuffle(label)
edges = []
for i in range(1, n):
    if kind == "path":
        p = i - 1
    elif kind == "star":
        p = 0
    elif kind == "binary":
        p = (i - 1) // 2
    elif kind == "comb":
        p = i - 1 if i < n // 2 else i - n // 2
    elif kind == "fork":
        p = i - 2 if i > 1 else 0
    elif kind == "deep":
        p = rng.randint(max(0, i - 3), i - 1)
    else:
        p = rng.randrange(i)
    edges.append((label[p], label[i]))
rng.shuffle(edges)
if kind == "path" and n > 1:
    ends = [label[0], label[-1]]
elif kind == "fork" and n > 2:
    ends = [label[-1], label[-2]]
else:
    ends = [rng.randint(1, n), rng.randint(1, n)]


def value():
    if kind == "path" and top > 10**6:
        return rng.randint(top // 2, top)
    return rng.randint(-top, top)


print(n, c, q)
print(*[value() for _ in range(n)])
for u, v in edges:
    print(u, v)
for i in range(q):
    if rng.random() < (0.25 if n < 100 else 0.08):
        print(1, rng.randint(1, n), value())
    else:
        if n > 100 and rng.random() < 0.8:
            u, v = ends[0], ends[1]
            if rng.random() < 0.5:
                u, v = v, u
        else:
            u, v = rng.randint(1, n), rng.randint(1, n)
        print(2, u, v, rng.choice([0, c, rng.randint(0, c)]))
