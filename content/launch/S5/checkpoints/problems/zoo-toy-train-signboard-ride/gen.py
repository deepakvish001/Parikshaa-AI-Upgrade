import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, mode, k = A[1], A[2], A[3]
order = list(range(1, n + 1))
rng.shuffle(order)
nxt = [0] * (n + 1)
if mode == "random":
    for i in range(1, n + 1):
        nxt[i] = rng.randint(0, n)
    start = rng.randint(1, n)
else:
    for i in range(n - 1):
        nxt[order[i]] = order[i + 1]
    start = order[0]
    if mode == "ring":
        nxt[order[-1]] = order[0]
    elif mode == "tail":
        nxt[order[-1]] = order[n // 2]
print(n, start, k)
print(*nxt[1:])
print(*arr(n, 1, 1000))
