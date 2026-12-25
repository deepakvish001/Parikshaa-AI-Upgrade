import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
up = []
for i in range(2, n + 1):
    if kind in ("chain", "deep"):
        up.append(i - 1 if kind == "chain" or rng.random() < 0.9 else rng.randint(1, i - 1))
    elif kind in ("star", "edge"):
        up.append(1)
    elif kind == "twin":
        up.append(1 if i in (2, n // 2 + 1) else i - 1)
    elif kind == "tail":
        up.append(1 if i == n else i - 1)
    elif kind == "comb":
        up.append(i - 1 if i % 2 == 0 else max(1, i - 2))
    elif kind == "broom":
        up.append(i - 1 if i <= n // 2 else n // 2)
    else:
        up.append(rng.randint(1, i - 1))
big = 10**6 if kind in ("chain", "heavy", "edge", "broom", "deep", "twin") else 9
w = [rng.randint(max(1, big // 2), big) for _ in range(n - 1)]
total = 2 * sum(w)
kids = [[] for _ in range(n + 1)]
for i, u in enumerate(up, 2):
    kids[u].append(i)
# first arrivals along one random walk that respects the tape
if kind == "tail":
    w = [rng.randint(900000, 999000) for _ in range(n - 2)] + [10**6]
    d, minute = [], 0
    for x in w[:-1]:
        minute += x
        d.append(minute + 1000)
    d.append(2 * minute + 10**6 + rng.randint(0, 9))
    print(n)
    for i in range(n - 1):
        print(up[i], w[i], d[i])
    raise SystemExit
when = [0] * (n + 1)
minute = 0
stack = [(1, rng.sample(kids[1], len(kids[1])))]
while stack:
    v, todo = stack[-1]
    if todo:
        c = todo.pop()
        minute += w[c - 2]
        when[c] = minute
        stack.append((c, rng.sample(kids[c], len(kids[c]))))
    else:
        stack.pop()
        if v > 1:
            minute += w[v - 2]
if kind == "loose":
    d = [10**11] * (n - 1)
elif kind == "tight":
    d = [rng.randint(1, max(1, total)) for _ in range(n - 1)]
elif kind == "same":
    d = [max(1, total)] * (n - 1)
else:
    shift = rng.choice([0, 0, 1, 7, 50, -1])
    spread = rng.choice([0, 0, 3, 30]) if big == 9 else 0
    d = [max(1, when[i] + shift + rng.randint(0, spread)) for i in range(2, n + 1)]
print(n)
for i in range(n - 1):
    print(up[i], w[i], d[i])
