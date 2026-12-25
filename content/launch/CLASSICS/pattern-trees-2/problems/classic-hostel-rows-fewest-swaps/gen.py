import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, shape, kind = A[1], A[2], A[3]
left = [0] * (n + 1)
right = [0] * (n + 1)
opened = [1]
for i in range(2, n + 1):
    if shape == "path":
        p, side = i - 1, rng.randrange(2)
    elif shape == "full":
        p, side = i // 2, i % 2
    else:
        j = len(opened) - 1 if shape == "deep" and rng.random() < 0.8 else rng.randrange(len(opened))
        p = opened[j]
        if left[p] or right[p]:
            side = 0 if not left[p] else 1
            opened[j] = opened[-1]
            opened.pop()
        else:
            side = rng.randrange(2)
        opened.append(i)
    if side == 0:
        left[p] = i
    else:
        right[p] = i
roll = [0] * (n + 1)
if kind == "tight":
    values = perm(n)
else:
    values = rng.sample(range(1, 10**6 + 1), n)
level = [1]
at = 0
pool = sorted(values)
while level:
    k = len(level)
    part = pool[at:at + k] if kind in ("sorted", "rotate", "reversed", "pairs", "shuffle") else values[at:at + k]
    if kind == "rotate":
        part = part[1:] + part[:1]
    elif kind == "reversed":
        part = part[::-1]
    elif kind == "pairs":
        for i in range(0, k - 1, 2):
            part[i], part[i + 1] = part[i + 1], part[i]
    elif kind == "shuffle":
        rng.shuffle(part)
    for v, value in zip(level, part):
        roll[v] = value
    at += k
    level = [c for v in level for c in (left[v], right[v]) if c]
print(n)
print(*roll[1:])
for i in range(1, n + 1):
    print(left[i], right[i])
