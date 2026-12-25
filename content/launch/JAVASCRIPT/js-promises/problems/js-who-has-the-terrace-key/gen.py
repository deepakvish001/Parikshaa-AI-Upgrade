import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, kind = A[1], A[2]
order = perm(n)
if min(order) == 0:
    order = [x + 1 for x in order]
says = [0] * (n + 1)
if kind == "random":
    for i in range(1, n + 1):
        says[i] = rng.randint(0, n)
    start = rng.randint(1, n)
else:
    for a, b in zip(order, order[1:]):
        says[a] = b
    start = order[0]
    if kind == "tail_loop":
        says[order[-1]] = order[rng.randint(n // 2, n - 1)]
    elif kind == "full_loop":
        says[order[-1]] = order[0]
    elif kind == "self":
        says[order[-1]] = order[-1]
print(n, start)
print(*says[1:])
