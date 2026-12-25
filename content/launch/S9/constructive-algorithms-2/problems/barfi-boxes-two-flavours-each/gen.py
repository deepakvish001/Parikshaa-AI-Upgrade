import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, size, kind = A[1], A[2], A[3]
total = n * size
if kind == "equal":
    w = [size] * n
elif kind == "one":
    w = [1] * n
    w[rng.randrange(n)] = total - (n - 1)
elif kind == "half":
    w = [1] * (n - n // 4)
    rest = total - len(w)
    k = n // 4
    if k:
        w += [rest // k] * k
        w[-1] += rest % k
    else:
        w[0] += rest
    rng.shuffle(w)
elif kind == "near":
    w = [size] * n
    for _ in range(n * 2):
        i, j = rng.randrange(n), rng.randrange(n)
        if w[i] > 1:
            w[i] -= 1
            w[j] += 1
elif kind == "stairs":
    w = [size] * n
    for i in range(n // 2):
        d = rng.randrange(size)
        w[i] -= d
        w[n - 1 - i] += d
    w.sort()
else:
    cuts = sorted(rng.randrange(total - n + 1) for _ in range(n - 1))
    pts = [0] + cuts + [total - n]
    w = [pts[i + 1] - pts[i] + 1 for i in range(n)]
print(n, size)
print(*w)
