import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
big = 10**9


def word(i, width):
    s = ""
    for _ in range(width):
        s = chr(97 + i % 26) + s
        i //= 26
    return s


k = rng.randint(1, 8)
if kind in ("distinct", "shared", "rich", "flat"):
    k = 1000
if kind == "allk":
    k = 3 * n
names = ["a", "b", "ab", "c"]
if kind == "samename":
    names = ["a", "b"]
elif kind == "textprefix":
    names = ["a", "aa", "aaa", "ab"]
many = [word(i, 4) for i in rng.sample(range(26**4), 400)]
order = list(range(n))
rng.shuffle(order)
print(n, min(k, 1000))
for i in range(n):
    size = rng.randint(0, 9)
    depth = rng.randint(1, 3)
    parts = [rng.choice(names) for _ in range(depth)]
    if kind == "ties":
        size = rng.choice([1, 2])
    elif kind == "equal":
        size = 7
    elif kind == "zero":
        size = rng.choice([0, 0, 0, 1])
    elif kind == "flat":
        size = rng.randint(1, big)
        parts = [word(order[i] % max(1, n // 2), 6)]
    elif kind == "deep":
        parts = [rng.choice(names) for _ in range(3)]
    elif kind == "chain":
        size = big
        parts = ["docs", "tax", "old"]
    elif kind == "rich":
        size = big - rng.randint(0, 3)
        parts = [rng.choice(many) for _ in range(3)]
    elif kind == "wide":
        size = rng.randint(1, big)
        parts = [rng.choice(many[:20]), rng.choice(many), rng.choice(many)][:depth]
    elif kind == "distinct":
        size = big - rng.randint(0, 3)
        parts = [word(order[i], 4)] * 3
    elif kind == "shared":
        size = big - rng.randint(0, 3)
        parts = ["root", word(order[i], 5), word(order[i], 4)]
    print(size, "/".join(parts))
