import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
order = list(range(n))
if kind != "rotate" and kind != "same":
    rng.shuffle(order)
a = list(range(n))
if kind == "random":
    a = order[:]
    rng.shuffle(a)
elif kind != "same":
    if kind in ("one", "rotate"):
        sizes = [n]
    elif kind == "pairs":
        sizes = [2] * (n // 2)
    elif kind == "late":
        big = n - n // 3
        order.sort(key=lambda v: (v == 0, v))
        order = order[-1:] + order[:-1]
        sizes = [1, n - big - 1 if n - big > 1 else 0, big]
    else:
        sizes = []
        left = n
        while left:
            s = rng.randint(1, max(1, left // 2 + 1))
            s = min(s, left)
            sizes.append(s)
            left -= s
    p = 0
    for s in sizes:
        group = order[p:p + s]
        p += s
        for i in range(len(group)):
            a[group[i]] = group[(i + 1) % len(group)]
print(n)
print(*a)
