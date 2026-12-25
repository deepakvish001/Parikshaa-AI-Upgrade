# Args: seed n kind. kind: random, loop, tail, into, pairs,
# cycles (only loops, two longest of equal size), fork (two equally long tails into one pair).
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "loop":
    to = [i % n + 1 for i in range(1, n + 1)]
elif kind == "tail":
    to = [2] + [i + 1 for i in range(2, n)] + [n - 1]
elif kind == "into":
    to = [2, 1] + [i - 1 for i in range(3, n + 1)]
elif kind == "pairs":
    to = [i + 1 if i % 2 == 1 and i < n else i - 1 for i in range(1, n + 1)]
elif kind == "cycles":
    p = list(range(1, n + 1))
    rng.shuffle(p)
    big = n // 5
    sizes = [big, big]
    left = n - 2 * big
    while left:
        size = left if left < 4 else rng.randint(2, min(left - 2, 50))
        sizes.append(size)
        left -= size
    to = [0] * n
    at = 0
    for size in sizes:
        part = p[at : at + size]
        at += size
        for i in range(size):
            to[part[i] - 1] = part[(i + 1) % size]
elif kind == "fork":
    p = list(range(1, n + 1))
    rng.shuffle(p)
    a, b, rest = p[0], p[1], p[2:]
    to = [0] * n
    to[a - 1], to[b - 1] = b, a
    half = len(rest) // 2
    for part, end in ((rest[:half], a), (rest[half : 2 * half], b)):
        for i, x in enumerate(part):
            to[x - 1] = part[i + 1] if i + 1 < len(part) else end
    for x in rest[2 * half :]:
        to[x - 1] = a
else:
    to = []
    for i in range(1, n + 1):
        x = rng.randint(1, n - 1)
        to.append(x + 1 if x >= i else x)
print(n)
print(*to)
