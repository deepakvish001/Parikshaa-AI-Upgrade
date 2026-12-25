import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
def word(i):
    s = ""
    i += 1
    while i:
        i -= 1
        s = chr(97 + i % 26) + s
        i //= 26
    return s
big = 10**9
pool = [word(i) for i in range(4)]
idpool = list(range(1, max(2, n // 2) + 1))
if kind == "distinct" or kind == "manylabels" or kind == "rich":
    idpool = None
if kind == "manylabels":
    pool = [word(i) for i in range(3 * n)]
k = rng.randint(1, 4)
if kind in ("manylabels", "distinct"):
    k = n
print(n, k)
for i in range(n):
    key = 10**9 - i if idpool is None else rng.choice(idpool)
    size = rng.randint(1, 4)
    c = rng.randint(0, 3)
    if kind == "ties":
        size = rng.choice([1, 2])
    elif kind == "rich":
        size = big
        c = rng.randint(1, 3)
    elif kind == "distinct":
        size = big - rng.randint(0, 3)
    elif kind == "manylabels":
        size = big
        c = 3
    elif kind == "replace":
        size = rng.randint(1, big)
        key = rng.randint(1, 5)
    elif rng.random() < 0.2:
        size = 0
    if size == 0:
        c = 0
    if kind == "manylabels":
        tags = [pool[3 * i], pool[3 * i + 1], pool[3 * i + 2]]
    else:
        tags = rng.sample(pool, c)
    print(key, size, ",".join(tags) if tags else "-")
