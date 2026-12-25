import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, kind, sizes, slack = A[1], A[2], str(A[3]), A[4]
p = [int(rng.choice(sizes)) for _ in range(n)]
order = [i - 1 for i in perm(n)]
if kind == "reversed":
    # the last numbers are the most urgent
    order = list(range(n - 1, -1, -1))
elif kind == "near":
    order = list(range(n))
    for x in range(0, n - 1):
        if rng.random() < 0.5:
            order[x], order[x + 1] = order[x + 1], order[x]
elif kind == "halves":
    # the second half of the numbers comes first
    order = list(range(n // 2, n)) + list(range(n // 2))
d = [0] * n
now = 0
block = []
for x, i in enumerate(order):
    now += p[i]
    d[i] = now + rng.randint(0, slack)
    if kind == "blocks":
        # groups that share one tight deadline
        block.append(i)
        if len(block) == 4 or x == n - 1 or rng.random() < 0.2:
            for j in block:
                d[j] = now + slack
            block = []
    elif kind == "late":
        # almost all deadlines are far away, a few are tight
        d[i] = now + slack if rng.random() < 0.15 else 10**9 - rng.randint(0, 5)
if kind == "impossible":
    i = max(range(n), key=lambda j: d[j])
    total = sum(p)
    d = [min(x, total - 1) if x > 1 else x for x in d]
elif kind == "same":
    d = [now] * n
elif kind == "wild":
    d = [rng.randint(1, now + slack) for _ in range(n)]
elif kind == "free":
    d = [10**9 - rng.randint(0, 9) for _ in range(n)]
print(n)
for a, b in zip(p, d):
    print(a, max(1, b))
