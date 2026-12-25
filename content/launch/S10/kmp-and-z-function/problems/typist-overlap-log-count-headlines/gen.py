import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, n = A[1], A[2]
K = rng.choice([2, 3, 4]) if n <= 9 else rng.choice([2, 3, 26, 1000000000])
if n > 9 and kind in ("all", "distinct", "blocks", "runs"):
    K = rng.choice([3, 26, 1000000000, 999999999])


def log(s):
    p = [0] * len(s)
    j = 0
    for i in range(1, len(s)):
        while j and s[i] != s[j]:
            j = p[j - 1]
        if s[i] == s[j]:
            j += 1
        p[i] = j
    return p


if kind == "all":
    s = [0] * n
elif kind == "distinct":
    s = [0] + [1 + i for i in range(n - 1)]
    K = max(K, n)
elif kind == "two":
    s = [rng.choice([0, 0, 0, 1]) for _ in range(n)]
elif kind == "three":
    s = [rng.randrange(3) for _ in range(n)]
elif kind == "period" or kind == "low":
    base = [rng.randrange(3) for _ in range(rng.randint(1, 4))]
    s = (base * n)[:n]
elif kind == "runs":
    m = rng.randint(1, max(1, n // 3))
    s = (([0] * m + [1]) * (n // (m + 1) + 1))[:n]
elif kind == "blocks":
    s = [0]
    c = 1
    while len(s) < n:
        s = s + [c] + s
        c += 1
    s = s[:n]
else:
    s = [rng.randrange(2) for _ in range(n)]
p = log(s)
if kind == "bad" and n > 1:
    i = rng.randrange(n)
    p[i] = rng.randint(0, i + 1)
if kind == "low" and n > 2:
    on = [i for i in range(n) if p[i] > 1]
    if on:
        i = rng.choice(on[-3:])
        p[i] = rng.randint(1, p[i] - 1)
if kind == "late" and n > 2:
    i = n - 1
    p[i] = p[i - 1] + 1 if p[i] != p[i - 1] + 1 else max(0, p[i - 1] - 1)
if n <= 9:
    K = min(K, 4)
print(n, K)
print(*p)
