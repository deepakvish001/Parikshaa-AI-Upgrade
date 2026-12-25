import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


from bisect import bisect_left, bisect_right
n, q, kind = A[1], A[2], A[3]
top = 10**6
if kind == "tiny":
    pages, vals = arr(n, 1, 5), 5
elif kind == "same":
    pages, vals = [7] * n, 9
elif kind == "two":
    pages, vals = [rng.choice([3, 8]) for _ in range(n)], 9
elif kind == "up":
    pages, vals = sorted(arr(n, 1, top)), top
elif kind == "rare":
    pages, vals = [5] * n, top
    for i in range(max(1, n // 1000)):
        pages[n - 1 - rng.randrange(max(1, n // 100))] = 9
else:
    pages, vals = arr(n, 1, top), top
size = 1
while size < n:
    size *= 2
tree = [[] for _ in range(2 * size)]
for i in range(n):
    tree[size + i] = [pages[i]]
for v in range(size - 1, 0, -1):
    tree[v] = sorted(tree[2 * v] + tree[2 * v + 1])
print(n, q)
print(*pages)
last = 0
for t in range(q):
    l = rng.randint(1, n)
    if kind == "rare":
        l = rng.randint(1, max(1, n // 50))
        x = y = 9 if rng.random() < 0.7 else rng.choice([6, top])
    elif kind == "up" or kind == "rand":
        x, y = sorted([rng.randint(1, vals), rng.randint(1, vals)])
        if rng.random() < 0.3:
            y = x = rng.choice(pages)
    else:
        x, y = sorted([rng.randint(1, vals), rng.randint(1, vals)])
    nodes, node = [], l - 1 + size
    while True:
        while node % 2 == 0:
            node //= 2
        nodes.append(node)
        node += 1
        if node & (node - 1) == 0:
            break
    have = sum(bisect_right(tree[v], y) - bisect_left(tree[v], x) for v in nodes)
    r = rng.random()
    if r < 0.3:
        k = have
    elif r < 0.45:
        k = have + 1
    elif r < 0.85:
        k = rng.randint(1, max(1, have))
    else:
        k = rng.randint(1, min(n, 4))
    k = min(max(k, 1), n)
    print(l ^ last, k, x, y)
    answer, left = -1, k
    if have >= k:
        for v in nodes:
            fit = bisect_right(tree[v], y) - bisect_left(tree[v], x)
            if fit >= left:
                while v < size:
                    v *= 2
                    fit = bisect_right(tree[v], y) - bisect_left(tree[v], x)
                    if fit < left:
                        left -= fit
                        v += 1
                answer = v - size + 1
                break
            left -= fit
    last = max(answer, 0)
