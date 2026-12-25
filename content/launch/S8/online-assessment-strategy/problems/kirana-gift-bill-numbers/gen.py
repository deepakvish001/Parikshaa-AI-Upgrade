import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


# Args: seed n q top style. style: near, far, exact (marks are running totals), desc (large marks first),
# beyond (most marks just above the year's total).
if A[4] in ("exact", "desc", "beyond"):
    n, q, top, style = A[1], A[2], A[3], A[4]
    bill = arr(n, max(1, top // 2), top)
    pre = []
    t = 0
    for b in bill:
        t += b
        pre.append(t)
    if style == "exact":
        mark = [rng.choice(pre) for _ in range(q - 1)] + [pre[-1]]
    elif style == "desc":
        mark = sorted((rng.randint(1, t) for _ in range(q)), reverse=True)
    else:
        mark = [t + rng.choice([0, 1, 1, 2, top]) for _ in range(q - 1)] + [t + 1]
    print(n, q)
    print(*bill)
    print(*mark)
    sys.exit()
n, q, top, style = A[1], A[2], A[3], A[4]
print(n, q)
bill = arr(n, max(1, top // 2) if style == "far" else 1, top)
print(*bill)
s = sum(bill)
if style == "far":
    print(*[rng.randint(s * 3 // 4, s) for _ in range(q)])
else:
    pre = []
    t = 0
    for b in bill:
        t += b
        pre.append(t)
    print(*[rng.choice(pre) + rng.choice([-1, 0, 0, 1]) or 1 for _ in range(q)])
