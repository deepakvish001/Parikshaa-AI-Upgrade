import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, p, q, kind = A[1], A[2], A[3], A[4]
big = 10000
def val():
    if kind == "big":
        return big
    if kind == "negbig":
        return -big
    lim = big if kind == "wide" else 9
    return rng.choice([-1, 1]) * rng.randint(1, lim)
def pick(k):
    return rng.sample(range(1, n + 1), k)
if kind in ("big", "negbig", "same"):
    a = pick(p)
    b = a[:q]
    rng.shuffle(b)
elif kind == "apart":
    both = pick(p + q)
    a, b = both[:p], both[p:]
else:
    a, b = pick(p), pick(q)
    if kind == "wide":
        common = a[: min(p, q) // 2]
        seen = set(common)
        rest = [x for x in b if x not in seen]
        b = common + rest[: q - len(common)]
        rng.shuffle(b)
print(n, p, len(b))
for d in a:
    print(d, val())
minus = kind == "negbig"
for d in b:
    print(d, big if minus else val())
