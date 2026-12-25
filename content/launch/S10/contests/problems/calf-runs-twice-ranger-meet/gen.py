import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, q, kind = A[1], A[2], A[3]
if kind == "random":
    to = [rng.randint(1, n) for _ in range(n)]
elif kind == "loop":
    to = [i % n + 1 for i in range(1, n + 1)]
elif kind == "tail":
    L = max(1, min(n, rng.choice([1, 2, 3, 4, 5, 6])))
    to = [i % L + 1 if i <= L else i - 1 for i in range(1, n + 1)]
elif kind == "halftail":
    L = max(1, n // 2)
    to = [i % L + 1 if i <= L else i - 1 for i in range(1, n + 1)]
    if n > L:
        to[L] = 1
elif kind == "bushy":
    L = max(1, min(n, rng.randint(1, 4)))
    to = [i % L + 1 if i <= L else rng.randint(max(1, i - 3), i - 1) for i in range(1, n + 1)]
elif kind == "loops":
    to = []
    i = 1
    while i <= n:
        L = min(rng.randint(1, max(1, n // 3)), n - i + 1)
        to += [i + (j + 1) % L for j in range(L)]
        i += L
else:
    to = [1] * n
label = perm(n)
new = [0] * n
for i in range(n):
    new[label[i] - 1] = label[to[i] - 1]
print(n, q)
print(*new)
for _ in range(q):
    if kind in ("tail", "bushy", "halftail") and rng.random() < 0.6:
        x = rng.randint(1, n)
        y = rng.randint(1, n)
        if rng.random() < 0.5:
            y = min(n, max(1, 2 * x - rng.randint(0, 4)))
        print(label[x - 1], label[y - 1])
    elif kind == "loop" and rng.random() < 0.5:
        x = rng.randint(1, n)
        y = x % n + 1
        print(label[y - 1], label[x - 1])
    else:
        print(rng.randint(1, n), rng.randint(1, n))
