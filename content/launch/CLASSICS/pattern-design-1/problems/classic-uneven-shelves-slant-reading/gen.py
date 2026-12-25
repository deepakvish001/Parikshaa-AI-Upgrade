import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, total, kind = A[1], A[2], A[3]
size = [1] * n
extra = total - n
if kind in ("top", "bottom", "middle"):
    size[{"top": 0, "bottom": n - 1, "middle": n // 2}[kind]] += extra
elif kind == "even":
    for i in range(extra):
        size[i % n] += 1
elif kind != "ones":
    cuts = sorted(rng.randint(0, extra) for _ in range(n - 1))
    size = [1 + b - a for a, b in zip([0] + cuts, cuts + [extra])]
    if kind == "up":
        size.sort()
    elif kind == "down":
        size.sort(reverse=True)
print(n)
for k in size:
    print(k, *[rng.randint(0, 100000) for _ in range(k)])
