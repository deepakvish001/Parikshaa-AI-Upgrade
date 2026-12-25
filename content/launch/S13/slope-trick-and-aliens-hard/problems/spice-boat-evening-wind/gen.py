import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, amax, mmax, dmax, kind = A[1], A[2], A[3], A[4], A[5], A[6]
r = rng.randint
m = [r(0, mmax) for _ in range(n)]
d = [r(0, dmax) for _ in range(n)]
a = [r(0, amax) for _ in range(n)]
if kind == "full":
    m, d = [mmax] * n, [dmax] * n
elif kind == "ends":
    a = [amax * (i % 2) for i in range(n)]
elif kind == "flat":
    a = [amax // 2] * n
elif kind == "turns":
    # days with only rowing, then days with only wind
    for i in range(n):
        if i // 3 % 2:
            m[i] = 0
        else:
            d[i] = 0
elif kind == "halves":
    # every kink is made first (read from the last day), then one long wind removes them
    for i in range(n):
        if i < n // 2:
            m[i] = 0
        else:
            d[i] = 0
elif kind == "drift":
    a.sort()
elif kind == "far":
    a = [rng.choice([0, 1, amax - 1, amax]) for _ in range(n)]
elif kind == "same":
    d = m[:]
elif kind == "odd":
    # small pushes and uneven arms: the arms often meet between two integers
    a = [r(0, amax // 3) if r(0, 3) else amax for _ in range(n)]
    d = [r(1, max(1, dmax)) for _ in range(n)]
if amax <= 60:
    starts = [i * amax // max(1, q - 1) for i in range(q)]
elif kind == "narrow":
    starts = [r(0, 100) for _ in range(q)]
else:
    starts = [rng.choice([0, amax, r(0, amax), r(0, amax), r(0, amax)]) for _ in range(q)]
print(n, q)
for i in range(n):
    print(m[i], d[i], a[i])
print(*starts)
