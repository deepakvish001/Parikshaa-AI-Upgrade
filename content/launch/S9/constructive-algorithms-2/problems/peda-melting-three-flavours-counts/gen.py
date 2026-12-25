import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

s, kind = A[1], A[2]


def split():
    i, j = sorted((rng.randrange(s + 1), rng.randrange(s + 1)))
    return [i, j - i, s - j]


def walk(start, steps):
    cur = start[:]
    for _ in range(steps):
        ok = [i for i in range(3) if cur[(i + 1) % 3] and cur[(i + 2) % 3]]
        if not ok:
            break
        i = rng.choice(ok)
        cur = [v - 1 for v in cur]
        cur[i] += 3
    return cur


a = split()
if kind == "walk":
    b = walk(a, rng.randrange(0, 2 * s + 1))
elif kind == "random":
    b = split()
elif kind == "congruent":
    b = split()
    for _ in range(200):
        if (a[0] - b[0]) % 3 == (a[1] - b[1]) % 3 == (a[2] - b[2]) % 3:
            break
        b = split()
elif kind == "single":
    a = [0, 0, 0]
    a[rng.randrange(3)] = s
    b = split()
elif kind == "tiny":
    a = rng.choice([[1, 1, s - 2], [0, 1, s - 1], [s - 1, 1, 0], [s // 2, s - s // 2, 0]])
    b = a[:]
    rng.shuffle(b)
elif kind == "far":
    a = [s // 2, s - s // 2, 0]
    k = rng.randrange(3)
    best = None
    for d in range(3):
        b = [0, 0, 0]
        b[k] = s - d
        b[(k + 1) % 3] = d
        if (a[0] - b[0]) % 3 == (a[1] - b[1]) % 3 == (a[2] - b[2]) % 3:
            best = b
    b = best or [0, 0, s]
elif kind == "swap":
    a = [100000, 0, 0]
    a = [100000, s, 0]
    b = [0, s, 100000]
else:
    a = [s - 2 * (s // 3), s // 3, s // 3]
    b = a[1:] + a[:1]
print(*a)
print(*b)
