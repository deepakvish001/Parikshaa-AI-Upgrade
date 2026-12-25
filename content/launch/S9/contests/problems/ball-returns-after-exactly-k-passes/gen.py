import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, k, kind = A[1], A[2], A[3]


def build(sizes, lead):
    # circles of these sizes; player 1 is in the first one
    rest = list(range(2, n + 1))
    rng.shuffle(rest)
    order = [1] + rest
    p = [0] * (n + 1)
    at = 0
    for size in [lead] + sizes:
        group = order[at : at + size]
        at += size
        for i in range(size):
            p[group[i]] = group[(i + 1) % size]
    return p[1:]


def parts(total, pick):
    out = []
    while total > 0:
        size = min(total, pick())
        out.append(size)
        total -= size
    return out


if kind == "random":
    p = perm(n)
elif kind == "small-circles":
    lead = rng.randint(1, 2)
    lead = min(lead, n)
    p = build(parts(n - lead, lambda: rng.randint(1, 3)), lead)
elif kind == "twos-and-threes":
    lead = 1
    p = build(parts(n - 1, lambda: rng.choice([2, 3, 3])), lead)
elif kind == "equal":
    p = build(parts(n - 1, lambda: 3), 1)
elif kind == "fixed":
    p = list(range(1, n + 1))
elif kind == "one":
    p = build([], n)
elif kind == "trap":
    # one big circle first, but two middle ones fit exactly
    big = n // 2
    mid = (n - 1 - big) // 2
    p = build([big, mid, n - 1 - big - mid], 1)
    k = 1 + 2 * mid if kind == "trap" else k
elif kind == "distinct":
    sizes, s, used = [], 2, 1
    while used + s <= n:
        sizes.append(s)
        used += s
        s += 1
    p = build(sizes + [1] * (n - used), 1)
else:
    p = build(parts(n - 1, lambda: rng.randint(1, max(1, n // 4))), 1)
print(n, max(1, min(k, n)))
print(*p)
