import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
win = [None] * n
if kind in ("near", "exact", "broken", "wide"):
    left = right = rng.randrange(n)
    hour = {left: 1}
    for t in range(2, n + 1):
        if right == n - 1 or (left > 0 and rng.random() < 0.5):
            left -= 1
            hour[left] = t
        else:
            right += 1
            hour[right] = t
    slack = {"near": 2, "exact": 0, "broken": 1, "wide": max(1, n // 2)}[kind]
    for i in range(n):
        t = hour[i]
        win[i] = [max(1, t - rng.randint(0, slack)), min(n, t + rng.randint(0, slack))]
    if kind == "broken":
        t = rng.randint(1, n)
        win[rng.randrange(n)] = [t, t]
elif kind == "open":
    win = [[1, n] for _ in range(n)]
elif kind == "early":
    win = [[1, rng.randint(max(1, n - 2), n)] for _ in range(n)]
elif kind == "late":
    for i in range(n):
        win[i] = [rng.randint(1, max(1, n // 3)), n]
elif kind == "chaos":
    for i in range(n):
        x, y = rng.randint(1, n), rng.randint(1, n)
        win[i] = [min(x, y), max(x, y)]
elif kind == "middle":
    mid = n // 2
    for i in range(n):
        d = abs(i - mid)
        win[i] = [max(1, d + 1), min(n, 2 * d + 2)]
print(n)
for x, y in win:
    print(x, y)
