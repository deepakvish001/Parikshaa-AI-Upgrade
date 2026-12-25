import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, hmax, wmax, kind, ask = A[1], A[2], A[3], A[4], A[5], A[6]
r = rng.randint
a = [r(0, hmax) for _ in range(n)]
w = [r(1, wmax) for _ in range(n)]
if kind == "two":
    a = [rng.choice([0, hmax]) for _ in range(n)]
elif kind == "comb":
    a = [hmax if i % 2 == 0 else 0 for i in range(n)]
elif kind == "bridge":
    # tall heavy trees with short light trees between them: filling the gap is right
    a = [r(max(0, hmax - 1), hmax) if i % 2 == 0 else r(0, hmax // 2) for i in range(n)]
    w = [r(max(1, wmax // 2), wmax) if i % 2 == 0 else r(1, max(1, wmax // 4)) for i in range(n)]
elif kind == "tower":
    # high places are heavy and narrow, low places are light and wide
    a = [hmax if r(0, 4) == 0 else r(0, max(1, hmax // 3)) for _ in range(n)]
    w = [wmax if x == hmax else r(1, max(1, wmax // 5)) for x in a]
elif kind == "up":
    a.sort()
elif kind == "down":
    a.sort(reverse=True)
elif kind == "hill":
    a.sort()
    a = a[::2] + a[1::2][::-1]
elif kind == "bowl":
    a.sort(reverse=True)
    a = a[::2] + a[1::2][::-1]
elif kind == "flat":
    a = [hmax] * n
elif kind == "zero":
    a = [0] * n
elif kind == "same":
    w = [wmax] * n
elif kind == "max":
    a = [hmax if i % 2 == 0 or r(0, 9) else r(0, hmax - 1) for i in range(n)]
    w = [wmax] * n
elif kind == "ends":
    # light runs at both ends next to heavy gaps
    a = [r(0, hmax) if 0 < i < n - 1 else hmax for i in range(n)]
    w = [r(max(1, wmax // 2), wmax) if 0 < i < n - 1 else 1 for i in range(n)]
elif kind == "waves":
    a = [min(hmax, max(0, hmax // 2 + r(-1, 1) + (i // 7 % 5 - 2) * hmax // 6)) for i in range(n)]
climb = sum(max(0, a[i] - (a[i - 1] if i else 0)) for i in range(n))
if ask == "all":
    k = list(range(q))
elif ask == "few":
    k = [r(0, min(climb + 1, 300)) for _ in range(q)]
else:
    k = [r(0, climb + 3) if r(0, 20) else 10**9 for _ in range(q)]
print(n, q)
print(*a)
print(*w)
print(*k)
