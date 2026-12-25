import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind = A[3]
n, q = A[1], A[2]
if kind == "equal":
    v = rng.randint(0, 100)
    a = [v] * n
elif kind == "up":
    a = sorted(arr(n, 0, 100))
elif kind == "down":
    a = sorted(arr(n, 0, 100), reverse=True)
elif kind == "two":
    a = [rng.choice([3, 7]) for _ in range(n)]
else:
    a = arr(n, 0, 100 if n > 10 else 9)
top = 100 if n > 10 else 9
rows = []
for _ in range(q):
    t = rng.randint(1, 2)
    low = rng.randint(0, top)
    k = rng.randint(1, max(1, n))
    if kind == "none":
        low = 100
    if kind == "one":
        k = 1
        low = rng.choice(a)
    if kind == "all":
        low, k = 0, n
    rows.append("%d %d %d" % (t, low, k))
out = "%d %d\n%s\n%s" % (n, q, " ".join(map(str, a)), "\n".join(rows))
print(out)
