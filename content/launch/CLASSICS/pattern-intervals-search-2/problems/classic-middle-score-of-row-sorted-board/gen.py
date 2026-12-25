import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind = A[1]
r, c, top = A[2], A[3], A[4]
if kind == "random":
    g = [sorted(arr(c, 1, top)) for _ in range(r)]
elif kind == "bands":
    g = [sorted(arr(c, i * top + 1, (i + 1) * top)) for i in range(r)]
    rng.shuffle(g)
elif kind == "equal":
    v = rng.randint(1, top)
    g = [[v] * c for _ in range(r)]
elif kind == "two":
    g = [sorted(rng.choice([1, top]) for _ in range(c)) for _ in range(r)]
elif kind == "skew":
    g = [sorted(arr(c, 1, 5)) for _ in range(r)]
    for row in g[: r // 2 + 1]:
        row[:] = sorted(arr(c, top - 5, top))
    rng.shuffle(g)
elif kind == "flat":
    flat = sorted(arr(r * c, 1, top))
    g = [flat[i * c:(i + 1) * c] for i in range(r)]
    rng.shuffle(g)
print(r, c)
for row in g:
    print(*row)
