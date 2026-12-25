import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, kind = A[1], A[2]


def from_blocks(count):
    count = min(count, n)
    cuts = sorted(rng.sample(range(1, n), count - 1))
    block_of = [0] * n
    for b in cuts:
        block_of[b] += 1
    for i in range(1, n):
        block_of[i] += block_of[i - 1]
    labels = list(block_of)
    rng.shuffle(labels)
    spots = [[] for _ in range(count)]
    for i, lab in enumerate(labels):
        spots[lab].append(i)
    q = [0] * n
    v = 1
    for b in range(count):
        for i in spots[b]:
            q[i] = v
            v += 1
    return q


if kind == "sorted":
    q = list(range(1, n + 1))
elif kind == "reverse":
    q = list(range(n, 0, -1))
elif kind == "chunks":
    size = rng.randint(2, max(2, n // 3))
    q = []
    for start in range(n, 0, -size):
        q += list(range(max(1, start - size + 1), start + 1))
elif kind == "power":
    count = 1
    while count * 2 <= n:
        count *= 2
    q = from_blocks(min(n, count))
elif kind == "over":
    count = 1
    while count * 2 + 1 <= n:
        count *= 2
    q = from_blocks(min(n, count + 1))
elif kind == "few":
    q = from_blocks(rng.randint(2, 6) if n >= 6 else min(n, 2))
elif kind == "five":
    q = from_blocks(5)
elif kind == "swap":
    q = list(range(1, n + 1))
    if n > 1:
        i = rng.randrange(n - 1)
        q[i], q[i + 1] = q[i + 1], q[i]
elif kind == "rotate":
    q = list(range(2, n + 1)) + [1]
elif kind == "zigzag":
    q = list(range(2, n + 1, 2)) + list(range(1, n + 1, 2))
else:
    q = perm(n)
    if min(q) == 0:
        q = [x + 1 for x in q]
print(n)
print(*q)
