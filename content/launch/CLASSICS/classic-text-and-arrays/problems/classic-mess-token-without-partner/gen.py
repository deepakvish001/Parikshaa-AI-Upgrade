import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

total, kind = A[1], A[2]
def page(k, where):
    pairs = k // 2
    vals = sorted(rng.sample(range(1, 10**6 + 1), pairs + 1))
    if where == "first":
        s = 0
    elif where == "last":
        s = pairs
    elif where == "mid":
        s = pairs // 2
    else:
        s = rng.randrange(pairs + 1)
    out = []
    for i, v in enumerate(vals):
        out += [v] if i == s else [v, v]
    return out
def odd(x):
    return x if x % 2 else x - 1
pages = []
if kind in ("first", "last", "mid", "any"):
    for _ in range(rng.randint(1, 4)):
        pages.append(page(odd(rng.randint(1, total)), kind))
    q = rng.randint(1, 8)
elif kind == "ones":
    pages = [page(1, "any") for _ in range(total)]
    q = total
elif kind == "edge":
    pages = [page(3, "first"), page(3, "last"), page(odd(total), "mid")]
    q = 6
elif kind == "many":
    left = 79000
    while left > 100 and len(pages) < total:
        k = odd(rng.randint(1, 160))
        pages.append(page(k, "any"))
        left -= k
    q = 40000
else:
    pages = [page(79999, kind[4:])]
    q = 40000
print(len(pages))
for p in pages:
    print(len(p), *p)
print(q)
print(*[rng.randint(1, len(pages)) for _ in range(q)])
