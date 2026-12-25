import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, n, q, wm = A[1], A[2], A[3], A[4]
w = [rng.randint(1, wm) for _ in range(n)]
if kind == "up":
    w.sort()
elif kind == "down":
    w.sort(reverse=True)
elif kind == "same":
    w = [rng.randint(1, wm)] * n
elif kind == "two":
    w = [rng.choice((1, wm)) for _ in range(n)]
elif kind == "saw":
    k = max(2, n // rng.randint(2, 6))
    w = [1 + (i % k) % wm for i in range(n)]
elif kind == "valley":
    w = [min(wm, 1 + abs(i - n // 2)) for i in range(n)]
elif kind == "drift":
    w = [max(1, min(wm, 1 + i * wm // n + rng.randint(-2, 2))) for i in range(n)]
elif kind == "comb":
    w = [wm // 2 + (i // 2) % (wm // 3 + 1) if i % 2 == 0 else wm // 2 - (i // 2) % (wm // 3 + 1) for i in range(n)]
    w = [max(1, min(wm, v)) for v in w]
print(n, q)
print(*w)
for i in range(q):
    l, r = rng.randint(1, n), rng.randint(1, n)
    l, r = min(l, r), max(l, r)
    if kind in ("up", "same", "drift", "comb", "down") and n > 100:
        l = rng.randint(1, n // 20)
        r = rng.randint(n - n // 20, n)
    print(l, r)
