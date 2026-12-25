import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]

def heap(k):
    return set(range(1, k + 1))

if kind in ("complete", "gap", "moved", "rightlast"):
    if kind == "complete":
        places = heap(n)
    elif kind == "gap":
        places = heap(n + 1)
        places.remove(rng.randint((n + 1) // 2 + 1, n))
    elif kind == "moved":
        places = heap(n - 1)
        free = [q for p in range(1, n) for q in (2 * p, 2 * p + 1) if q not in places]
        places.add(rng.choice(free))
    else:
        places = heap(n - 1)
        places.add(n + 1 if n % 2 == 0 else n + 2)
    left, right = {}, {}
    for p in places:
        if p > 1:
            (left if p % 2 == 0 else right)[p // 2] = p
    ids = list(places)
else:
    left, right = {}, {}
    free = [(1, 0), (1, 1)]
    for v in range(2, n + 1):
        if kind == "path":
            p, side = v - 1, 0
        elif kind == "zig":
            p, side = v - 1, v % 2
        else:
            i = rng.randrange(len(free))
            free[i], free[-1] = free[-1], free[i]
            p, side = free.pop()
        (left if side == 0 else right)[p] = v
        free.append((v, 0))
        free.append((v, 1))
    ids = list(range(1, n + 1))
rest = [p for p in ids if p != 1]
rng.shuffle(rest)
name = {1: 1}
for i, p in enumerate(rest):
    name[p] = i + 2
rows = [None] * n
for p in ids:
    l = name[left[p]] if p in left else 0
    r = name[right[p]] if p in right else 0
    rows[name[p] - 1] = f"{l} {r}"
print(n)
print("\n".join(rows))
