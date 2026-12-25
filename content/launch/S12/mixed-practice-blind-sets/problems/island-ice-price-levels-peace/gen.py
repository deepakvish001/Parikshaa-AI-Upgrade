import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, K, m, mode = A[1], A[2], A[3], A[4]
top = 10**6 if mode in ("big", "heavy") else 20
if n == 1:
    m = 0
cost = []
for i in range(n):
    if mode == "pull":
        best = 1 if i % 2 else K
        cost.append([abs(j - best) * rng.randint(5, 9) for j in range(1, K + 1)])
    else:
        cost.append(arr(K, top // 2 if mode == "big" else 0, top))
want = [rng.randint(1, K) for _ in range(n)]
rules = []
for r in range(m):
    if mode == "star":
        u, v = 1, rng.randint(2, n)
        if rng.random() < 0.5:
            u, v = v, u
    else:
        u, v = rng.sample(range(1, n + 1), 2)
    kind = rng.choice([1, 1, 2])
    if mode == "losses":
        kind = 1
    if mode == "promises":
        kind = 2
    if kind == 1:
        w = rng.randint(10**5, 10**6) if mode in ("big", "heavy") else rng.randint(0, 12)
    elif mode == "none":
        w = rng.randint(-K, 1)
    else:
        w = min(K, want[u - 1] - want[v - 1] + rng.choice([0, 0, 1, 2, K]))
        w = max(-K, w)
    rules.append((kind, u, v, w))
if mode == "none" and m >= 2:
    rules[0] = (2, 1, 2, 0)
    rules[1] = (2, 2, 1, -1)
    rng.shuffle(rules)
if mode == "ladder":
    m = len(rules)
    for i in range(min(m, n - 1)):
        rules[i] = (2, i + 1, i + 2, -1 if n <= K else 0)
print(n, K, m)
for row in cost:
    print(*row)
for rule in rules:
    print(*rule)
