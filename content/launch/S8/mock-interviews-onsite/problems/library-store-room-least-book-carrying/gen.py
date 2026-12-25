import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def parents(n, kind="random"):
    # parent of node 2..n (node 1 is the root), every parent smaller than its child
    if kind == "path":
        return list(range(1, n))
    if kind == "star":
        return [1] * (n - 1)
    if kind == "binary":
        return [i // 2 for i in range(2, n + 1)]
    if kind == "deep":
        return [rng.randint(max(1, i - 3), i - 1) for i in range(2, n + 1)]
    return [rng.randint(1, i - 1) for i in range(2, n + 1)]


# Args: seed n hi kind. kind: path, star, binary, deep or random shapes; "star2": a star
# whose centre is branch 2; "tie": a line with equal crates at the two ends only, so every
# branch costs the same; "twins": two equal arms below an empty branch 1; "heavyend": a
# line whose far end sends almost everything.
n, hi, kind = A[1], A[2], A[3]
print(n)
if kind in ("star2", "tie", "twins", "heavyend"):
    if kind == "star2":
        print(0, *[rng.randint(1, hi) for _ in range(n - 1)])
        rows = [(1, 1)] + [(2, rng.randint(1, hi)) for _ in range(n - 2)]
    elif kind == "tie":
        print(hi, *[0] * (n - 2), hi)
        rows = [(p, rng.randint(1, hi)) for p in parents(n, "path")]
    elif kind == "twins":
        arm = [(rng.randint(1, hi), rng.randint(1, hi)) for _ in range((n - 1) // 2)]
        print(0, *[c for c, _ in arm for _ in (0, 1)], *[0] * ((n - 1) % 2))
        rows = []
        for i, (_, w) in enumerate(arm):
            rows += [(1 if i == 0 else 2 * i, w), (1 if i == 0 else 2 * i + 1, w)]
        if (n - 1) % 2:
            rows.append((1, 1))
    else:
        print(*[rng.randint(0, 1) for _ in range(n - 20)], *[hi] * 20)
        rows = [(p, rng.randint(1, hi)) for p in parents(n, "path")]
    for p, w in rows:
        print(p, w)
    sys.exit()
print(*[rng.randint(0, hi) for _ in range(n)])
for p in (parents(n, kind) if n > 1 else []):
    print(p, rng.randint(1, hi if n < 1000 else 1000))
