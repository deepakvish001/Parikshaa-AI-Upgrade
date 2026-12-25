import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
m = A[3]
if kind in ("tiny", "tinyfree"):
    u = arr(n, 0, 3)
    g = arr(n, -5, 6)
elif kind == "max":
    u = [10**4] * n
    g = [10**4] * n
elif kind == "swing":
    u = [10**4] * n
    g = [10**4 if i % 2 == 0 else -10**4 for i in range(n)]
else:
    u = arr(n, rng.choice([0, 1000]), 10**4)
    g = arr(n, -10**4, 10**4)
if kind == "positive":
    g = arr(n, 1, 10**4)
elif kind == "negative":
    g = arr(n, -10**4, -1)
hidden = [rng.randint(0, x) for x in u]
pre = [0]
for x in hidden:
    pre.append(pre[-1] + x)
rules = []
width = max(1, n // 4)
for j in range(m):
    l = rng.randint(1, n)
    r = rng.randint(l, n)
    if kind == "slide":
        l = j % max(1, n - width + 1) + 1
        r = min(n, l + width - 1)
    s = pre[r] - pre[l - 1]
    slack = 2 if kind in ("tiny", "tinyfree") else 3000
    if kind == "tinyfree":
        lo, hi = sorted([rng.randint(0, 3 * n), rng.randint(0, 3 * n)])
    elif kind == "negative":
        lo, hi = max(0, s - rng.choice([0, slack])), 10**7
    elif kind == "positive":
        lo, hi = 0, s + rng.choice([0, slack])
    elif kind == "max":
        lo, hi = 0, 10**7
    elif kind == "swing":
        lo = hi = s if j % 3 == 0 else None
        if lo is None:
            lo, hi = max(0, s - 500), s + 500
    else:
        lo = max(0, s - rng.choice([0, 0, rng.randint(0, slack)]))
        hi = s + rng.choice([0, 0, rng.randint(0, slack)])
    rules.append((l, r, lo, hi))
if len(A) > 4 and rules:
    total = sum(u)
    k = rng.randrange(len(rules))
    l, r = rules[k][0], rules[k][1]
    top = sum(u[l - 1:r])
    rules[k] = (l, r, top + 1, top + 5)
print(n, len(rules))
print(*u)
print(*g)
for q in rules:
    print(*q)
