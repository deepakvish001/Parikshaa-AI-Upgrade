import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

w, k, m, q, kind = A[1], A[2], A[3], A[4], A[5]
total = m * 2**k
if kind == "ends":
    p = [1] + ([w] if m > 1 else []) + rng.sample(range(2, w), max(0, m - 2))
elif kind == "left":
    p = list(range(1, m + 1))
elif kind == "right":
    p = list(range(w - m + 1, w + 1))
else:
    p = rng.sample(range(1, w + 1), m)
rng.shuffle(p)
js = []
for i in range(q):
    if kind == "last":
        js.append(total - i % min(total, 2 * m))
    elif kind == "border":
        b = rng.randrange(2**k) * m
        js.append(min(total, max(1, b + rng.randint(0, 1))))
    elif kind == "all" and total <= q:
        js.append(i % total + 1)
    else:
        js.append(rng.randint(1, total))
print(w, k, m, q)
print(*p)
print("\n".join(map(str, js)))
