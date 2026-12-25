import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
n = A[2]
big = 10**9
links = []
def add(u, v, c):
    links.append((u, v, c))
def noise(count, lo, hi):
    for _ in range(count):
        u = rng.randint(1, n)
        v = rng.randint(1, n)
        if u != v:
            add(u, v, rng.randint(lo, hi))
if kind == "random":
    noise(rng.randint(0, 3 * n), 1, 9)
    k = rng.randint(1, n)
    b = rng.randint(0, 8)
elif kind == "tight":
    for i in range(1, n):
        add(i, i + 1, rng.randint(3, 9))
    noise(n, 1, 6)
    k = rng.randint(max(1, n - 3), n)
    b = rng.randint(0, 6)
elif kind == "twoways":
    for i in range(1, n):
        add(i, i + 1, rng.choice([2, 8]))
    for i in range(1, n - 1):
        if rng.random() < 0.6:
            add(i, i + 2, rng.choice([1, 2, 5]))
    add(1, n, 1)
    k = rng.randint(1, n)
    b = rng.choice([1, 3, 6])
elif kind == "large":
    for i in range(1, n):
        add(i, i + 1, rng.randint(1, big))
    noise(30000 - len(links), 1, big)
    k = rng.choice([8, 20, 100, 20000])
    b = rng.randint(0, big)
elif kind == "chain":
    for i in range(1, n):
        add(i, i + 1, big)
    k = n - 1
    b = big
elif kind == "shortchain":
    for i in range(1, n):
        add(i, i + 1, big - rng.randint(0, 100))
    k = n - 2
    b = big
elif kind == "dense":
    for i in range(1, n):
        add(i, i + 1, rng.randint(big // 2, big))
    noise(30000 - len(links), 1, big // 2)
    k = 20000
    b = big
elif kind == "sieve":
    # a long road of equal links, a weak last link, and many different limits in between
    for i in range(1, n - 1):
        add(i, i + 1, big)
    add(n - 1, n, rng.randint(2, 9))
    n -= 1
    noise(2 * n + 1 - len(links), 1000, big // 2)
    n += 1
    k = 20000
    b = 3
else:
    layer = 2
    while layer + 1 < n:
        add(layer, layer + 1, big)
        layer += 1
    add(1, 2, 1)
    add(layer, n, 1)
    noise(10000, 1, 5)
    k = 20000
    b = big
print(n, len(links), k, b)
for r in links:
    print(*r)
