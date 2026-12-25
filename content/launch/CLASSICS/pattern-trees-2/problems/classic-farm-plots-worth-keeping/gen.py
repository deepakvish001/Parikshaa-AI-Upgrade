import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, shape, mode = A[1], A[2], A[3]
up = [0, 0]
kids = [0] * (n + 1)
spine = 1
opened = [1]
for i in range(2, n + 1):
    if shape == "path":
        p = i - 1
    elif shape == "full":
        p = i // 2
    elif shape == "comb":
        p = spine
        if kids[p] == 1:
            spine = i
    else:
        j = len(opened) - 1 if shape == "deep" and rng.random() < 0.8 else rng.randrange(len(opened))
        p = opened[j]
        if kids[p] == 1:
            opened[j] = opened[-1]
            opened.pop()
        opened.append(i)
    kids[p] += 1
    up.append(p)
if mode == "big":
    val = [100000] * n
elif mode == "negbig":
    val = [-100000] * n
elif mode == "zero":
    val = [0] * n
elif mode == "spread":
    val = arr(n, -100000, 100000)
else:
    val = arr(n, -5, 5)
total = [0] * (n + 1)
total[1] = val[0]
for i in range(2, n + 1):
    total[i] = total[up[i]] + val[i - 1]
ends = sorted(total[i] for i in range(1, n + 1) if kids[i] == 0)
if mode == "keepall":
    limit = ends[0]
elif mode == "none":
    limit = ends[-1] + 1
elif mode == "one":
    limit = ends[-1]
elif mode == "zero":
    limit = 0
elif mode in ("big", "negbig"):
    limit = ends[len(ends) // 2]
else:
    limit = ends[rng.randrange(len(ends))] + rng.choice([0, 0, 0, 1, -1])
print(n, limit)
print(*val)
if n > 1:
    print(*up[2:])
