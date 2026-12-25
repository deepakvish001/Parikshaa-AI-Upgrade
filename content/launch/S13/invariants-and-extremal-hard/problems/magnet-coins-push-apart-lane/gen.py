import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, lo, hi, total, kind = A[1], A[2], A[3], A[4], A[5]
if kind == "stairs":
    # neighbouring squares, more and more coins to the right
    xs = list(range(lo, lo + n))
elif kind == "steps":
    gap = (hi - lo) // n
    xs = [lo + gap * i for i in range(n)]
else:
    xs = rng.sample(range(lo, hi + 1), n)
a = [1] * n
left = total - n
if kind == "one":
    a[rng.randint(0, n - 1)] += left
elif kind == "ends":
    p = min(range(n), key=lambda i: xs[i])
    q = max(range(n), key=lambda i: xs[i])
    a[p] += left // 2
    a[q] += left - left // 2
elif kind == "last":
    a[max(range(n), key=lambda i: xs[i])] += left
elif kind == "first":
    a[min(range(n), key=lambda i: xs[i])] += left
elif kind == "ones":
    pass
elif kind == "even" or kind == "steps":
    for i in range(n):
        a[i] += left // n
else:
    for _ in range(left):
        a[rng.randint(0, n - 1)] += 1
print(n)
order = list(range(n))
rng.shuffle(order)
for i in order:
    print(xs[i], a[i])
