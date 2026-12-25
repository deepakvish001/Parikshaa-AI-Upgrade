import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, q, kind, top = A[1], A[2], A[3], A[4]
rows = []
for i in range(n):
    a, r, b = rng.randint(1, top), rng.randint(0, top), rng.randint(1, top)
    if kind == "norest":
        r = 0
    elif kind == "rest":
        # short machine times, long and very different rests
        a, b = rng.randint(1, max(1, top // 10)), rng.randint(1, max(1, top // 10))
    elif kind == "early":
        a, b = min(a, b), max(a, b)
    elif kind == "late":
        a, b = max(a, b), min(a, b)
    elif kind == "equal":
        b = a
    elif kind == "same":
        a, r, b = top, top, top
    elif kind == "opposite":
        # a small roller time comes with a long rest: the two keys disagree
        a = rng.randint(1, max(1, top // 2))
        b = rng.randint(1, max(1, top // 2))
        r = max(0, top - 2 * min(a, b)) + rng.randint(0, 1)
        r = min(r, top)
    elif kind == "big":
        a, r, b = top - rng.randint(0, 3), rng.randint(0, 3), top - rng.randint(0, 3)
    rows.append((a, r, b))
changes = []
mode = A[5]
if mode == "fill":
    ids = perm(n)
    changes = [ids[i % n] for i in range(q)] if q <= n else ids + [rng.randint(1, n) for _ in range(q - n)]
elif mode == "blink":
    changes = [1 + (i // 2) % n for i in range(q)]
else:
    changes = [rng.randint(1, n) for _ in range(q)]
print(n, q)
for row in rows:
    print(*row)
print(*changes)
