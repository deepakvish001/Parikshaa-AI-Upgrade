import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, kind = A[1], A[2]
p = list(range(1, n + 1))


def rotate(ids):
    for a, b in zip(ids, ids[1:] + ids[:1]):
        p[a - 1] = b


order = perm(n)
if kind == "random":
    p = order[:]
elif kind == "sorted":
    pass
elif kind == "pairs":
    for i in range(0, n - 1, 2):
        rotate(order[i:i + 2])
elif kind == "onepair":
    if n > 1:
        rotate(order[:2])
elif kind == "cycle":
    rotate(order)
elif kind == "line":
    p = [i % n + 1 for i in range(1, n + 1)]
elif kind == "triples":
    for i in range(0, n - 2, 3):
        rotate(order[i:i + 3])
elif kind == "mixed":
    for i in range(0, n - 1, 2):
        rotate(order[i:i + 2])
    if n >= 3:
        p = list(range(1, n + 1))
        rotate(order[:3])
        for i in range(3, n - 1, 2):
            rotate(order[i:i + 2])
elif kind == "reverse":
    p = list(range(n, 0, -1))
else:
    i = 0
    while i < n:
        k = rng.randrange(1, 8)
        rotate(order[i:i + k])
        i += k
print(n)
print(*p)
