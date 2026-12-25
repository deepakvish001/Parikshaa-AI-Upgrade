import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, kind = A[1], A[2], A[3]
big = 10**9
if kind == "tiny":
    f = arr(n, 0, 4)
elif kind == "same":
    f = [7] * n
elif kind == "zeros":
    f = [0 if rng.random() < 0.7 else rng.randint(1, 9) for _ in range(n)]
elif kind == "big":
    f = arr(n, big - 3, big)
elif kind == "one":
    f = [1] * (n - 1) + [big]
    rng.shuffle(f)
elif kind == "up":
    f = sorted(arr(n, 0, big))
elif kind == "down":
    f = sorted(arr(n, 0, big), reverse=True)
else:
    f = arr(n, 0, big)
pre = [0]
for v in f:
    pre.append(pre[-1] + v)
print(n, q)
print(*f)
for t in range(q):
    l, r = sorted([rng.randint(1, n), rng.randint(1, n)])
    if rng.random() < 0.4:
        l, r = rng.randint(1, min(n, 3)), n - rng.randint(0, min(n - 1, 2))
        l = min(l, r)
    total = pre[r] - pre[l - 1]
    p = rng.random()
    if p < 0.18:
        T = total
    elif p < 0.26:
        T = total + 1
    elif p < 0.34:
        T = total - 1
    elif p < 0.4:
        T = rng.randint(1, r - l + 1)
    elif p < 0.55 and n <= 100:
        v = rng.choice(f[l - 1:r])
        T = sum(min(x, v) for x in f[l - 1:r]) + rng.randint(-1, 1)
    else:
        T = rng.randint(1, max(1, total))
    print(l, r, min(max(T, 1), 10**14))
