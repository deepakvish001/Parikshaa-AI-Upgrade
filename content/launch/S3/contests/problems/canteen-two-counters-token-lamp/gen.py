import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind, top = A[1], A[2], A[3], A[4]
total = n + m
tokens = sorted(rng.sample(range(1, top + 1), total))
if kind == "random":
    mine = set(rng.sample(range(total), n))
elif kind == "dosa_first":
    mine = set(range(n))
elif kind == "paratha_first":
    mine = set(range(m, total))
elif kind == "zigzag":
    small = min(n, m)
    order = []
    for _ in range(small):
        order += [1, 0]
    order += [1 if n > m else 0] * abs(n - m)
    mine = {i for i, d in enumerate(order) if d}
elif kind == "tail":
    head = rng.sample(range(n + m // 3), n)
    mine = set(head)
else:
    start = rng.randint(0, total - n)
    mine = set(range(start, start + n))
print(n, m)
print(*[t for i, t in enumerate(tokens) if i in mine])
print(*[t for i, t in enumerate(tokens) if i not in mine])
