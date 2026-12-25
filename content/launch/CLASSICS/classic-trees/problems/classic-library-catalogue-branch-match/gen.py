import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind, vals = A[1], A[2], A[3], A[4]
def code():
    return rng.randint(-vals, vals) if vals < 10000 else rng.choice([-10000, 10000, rng.randint(-10000, 10000)])
def build(size, shape):
    t = [None, [code(), 0, 0]]
    free = [(1, 1), (1, 2)]
    for i in range(2, size + 1):
        if shape == "chain":
            p, s = i - 1, 1
        elif shape == "zigzag":
            p, s = i - 1, 1 + i % 2
        else:
            j = rng.randrange(len(free))
            free[j], free[-1] = free[-1], free[j]
            p, s = free.pop()
        t.append([code(), 0, 0])
        t[p][s] = i
        free += [(i, 1), (i, 2)]
    return t
big = build(n, "chain" if kind.startswith("chain") else "zigzag" if kind == "zigzag" else "random")
def below(x):
    order, i = [x], 0
    while i < len(order):
        order += [c for c in big[order[i]][1:] if c]
        i += 1
    return order
if kind == "random":
    small = build(m, "random")
elif kind == "chainfull":
    small = [None] + [[big[n - m + i][0], i + 1 if i < m else 0, 0] for i in range(1, m + 1)]
else:
    start = n - m + 1 if kind in ("chain", "zigzag") else rng.randint(1, n)
    order = below(start)
    new = {x: i + 1 for i, x in enumerate(order)}
    small = [None] + [[big[x][0], new.get(big[x][1], 0), new.get(big[x][2], 0)] for x in order]
    if kind == "changed":
        small[-1][0] = max(-10000, small[-1][0] - 1) if small[-1][0] > -10000 else -9999
    elif kind == "cut" and len(small) > 2:
        last = len(small) - 1
        small.pop()
        for row in small[1:]:
            for s in (1, 2):
                if row[s] == last:
                    row[s] = 0
print(len(big) - 1, len(small) - 1)
for row in big[1:] + small[1:]:
    print(*row)
