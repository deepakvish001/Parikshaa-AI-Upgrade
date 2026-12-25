import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, kind = A[1], A[2]
a = [0] * (n + 1)


def ring(vals):
    for i, v in enumerate(vals):
        a[vals[i - 1]] = v


odd = list(range(1, n + 1, 2))
even = list(range(2, n + 1, 2))
rng.shuffle(odd)
rng.shuffle(even)
if kind == "sorted":
    for i in range(1, n + 1):
        a[i] = i
elif kind == "random":
    a[1:] = perm(n)
elif kind == "split":
    for group in (odd, even):
        at = 0
        while at < len(group):
            step = rng.randint(1, 3)
            ring(group[at:at + step])
            at += step
elif kind == "pairs" or kind == "oddpairs" or kind == "evenpairs":
    for name, group in (("odd", odd), ("even", even)):
        wide = kind == "pairs" or kind.startswith(name)
        step = 2 if wide else 1
        for at in range(0, len(group), step):
            ring(group[at:at + step])
elif kind == "kinds":
    ring(odd)
    ring(even)
elif kind == "one":
    ring(odd + even)
elif kind == "mix":
    vals = []
    for i in range(max(len(odd), len(even))):
        vals += odd[i:i + 1] + even[i:i + 1]
    ring(vals)
else:
    ring(odd[:1] + even)
    for v in odd[1:]:
        a[v] = v
print(n)
print(*a[1:])
