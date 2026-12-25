import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, m, kind = A[1], A[2], A[3]
FAR = 10**6
def line_of(count, top):
    return sorted(arr(count, 0, top))
x = line_of(n, 20)
w = arr(n, 1, 9)
g = line_of(m, 20)
c = arr(m, 0, max(1, 2 * sum(w) // m))
if kind == "tight":
    x = [5] * n
    g = sorted(arr(m, 4, 6))
    c = arr(m, 0, max(1, sum(w) // m))
elif kind == "roomy":
    c = [3 * 10**6] * m
elif kind == "zero":
    c = [0] * m
elif kind == "far":
    g = [0] * (m // 2) + [FAR] * (m - m // 2)
    x = line_of(n, FAR)
elif kind == "big":
    x = line_of(n, FAR)
    w = arr(n, 500, 1000)
    g = line_of(m, FAR)
    c = arr(m, 0, 1000 * n // m)
elif kind == "heavy":
    x = line_of(n, 30)
    w = arr(n, 900, 1000)
    g = line_of(m, 30)
    c = arr(m, 0, 100)
elif kind == "onebig":
    x = line_of(n, FAR)
    w = arr(n, 1000, 1000)
    g = line_of(m, FAR)
    c = [0] * m
    c[rng.randrange(m)] = 3 * 10**6
elif kind == "away":
    x = sorted(arr(n, FAR - 50, FAR))
    g = [0] + sorted(arr(m - 1, FAR - 100, FAR)) if m > 1 else [0]
elif kind == "spread":
    x = line_of(n, FAR)
    w = arr(n, 1, 1000)
    g = line_of(m, FAR)
    c = [sum(w) // m] * m
print(n, m)
for i in range(n):
    print(x[i], w[i])
for j in range(m):
    print(g[j], c[j])
