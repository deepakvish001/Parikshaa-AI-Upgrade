import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
free = [(1, 0), (1, 1)]
kids = [[0, 0] for _ in range(n + 1)]
for v in range(2, n + 1):
    if kind == "path":
        p, s = v - 1, rng.randrange(2)
    elif kind == "left":
        p, s = v - 1, 0
    elif kind == "comb":
        p, s = (v - 1, 1) if v % 2 == 1 else (max(1, v - 2), 0)
    elif kind in ("complete", "full9"):
        p, s = v // 2, v % 2
    elif kind == "deep" and rng.random() < 0.85 and not all(kids[v - 1]):
        p, s = v - 1, rng.randrange(2)
        if kids[p][s]:
            s = 1 - s
    else:
        while True:
            i = rng.randrange(len(free))
            free[i], free[-1] = free[-1], free[i]
            p, s = free.pop()
            if not kids[p][s]:
                break
    kids[p][s] = v
    free.append((v, 0))
    free.append((v, 1))
name = [0, 1] + rng.sample(range(2, n + 1), n - 1)
digit = [0] * (n + 1)
out = [None] * (n + 1)
for v in range(1, n + 1):
    if kind in ("full9", "path", "comb"):
        digit[name[v]] = 9
    elif kind == "binary":
        digit[name[v]] = rng.randrange(2)
    else:
        digit[name[v]] = rng.randrange(10)
    out[name[v]] = (name[kids[v][0]], name[kids[v][1]])
print(n)
print(*digit[1:])
for i in range(1, n + 1):
    print(*out[i])
