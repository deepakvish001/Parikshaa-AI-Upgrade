import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def parents(n, kind="random"):
    # parent of node 2..n (node 1 is the root), every parent smaller than its child
    if kind == "path":
        return list(range(1, n))
    if kind == "star":
        return [1] * (n - 1)
    if kind == "binary":
        return [i // 2 for i in range(2, n + 1)]
    if kind == "deep":
        return [rng.randint(max(1, i - 3), i - 1) for i in range(2, n + 1)]
    return [rng.randint(1, i - 1) for i in range(2, n + 1)]


def tree(n, kind):
    # parent of cave 2..n, always a smaller number
    if kind == "arms":
        return [max(1, i - 2) for i in range(2, n + 1)]
    if kind == "comb":
        half = (n + 1) // 2
        return [i - 1 if i <= half else i - half for i in range(2, n + 1)]
    if kind == "bush":
        k = max(1, int(n ** 0.5))
        return [i - k if i > k + 1 else 1 for i in range(2, n + 1)]
    return parents(n, kind)


def low(n):
    # a cave with a large number: deep in the long kinds of mine
    return n - rng.randint(0, min(n - 1, 3))


n, q, kind, mode, teams, last = A[1], A[2], A[3], A[4], A[5], A[6]
print(n, q)
print(*tree(n, kind))
if mode == "same":
    when = sorted(rng.randint(0, 3) * (last // 3) for _ in range(q))
elif mode == "late":
    when = sorted(last - rng.randint(0, min(last, 2 * q)) for _ in range(q))
else:
    when = sorted(rng.randint(0, last) for _ in range(q))
low_end, high_end = 1, n
for i, t in enumerate(when):
    c = rng.randint(1, teams)
    if i == q - 1 or rng.random() < (0.6 if mode == "ask" and i > q // 3 else 0.35):
        v = rng.choice([1, rng.randint(1, n), rng.randint(1, max(1, n // 6))])
        print(2, t, v, c)
        continue
    if mode == "nest":
        u, v = low_end, high_end
        low_end, high_end = low_end + rng.randint(0, 2), high_end - rng.randint(0, 2)
        if low_end >= high_end:
            low_end, high_end = 1, n
    elif mode == "sweep" and i % 50:
        u = v = rng.randint(1, n)
    elif mode in ("far", "sweep", "late"):
        u, v = rng.choice([(1, low(n)), (low(n), low(n)), (low(n), rng.randint(1, n))])
    elif mode == "leaf":
        u, v = n - rng.randint(0, n // 3), n - rng.randint(0, n // 3)
    else:
        u, v = rng.randint(1, n), rng.randint(1, n)
    if rng.random() < 0.5:
        u, v = v, u
    print(1, t, u, v, c)
