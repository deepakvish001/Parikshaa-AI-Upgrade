import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, cap = A[1], A[2], A[3]
a = [rng.randint(0, cap) for _ in range(n)]
if kind == "equal":
    a = [rng.randint(0, cap)] * n
elif kind == "one":
    a = [0] * n
    a[rng.randrange(n)] = cap
elif kind == "middle":
    a = [0] * n
    a[n // 2] = cap
elif kind == "halves":
    a = [0] * (n // 2) + [cap] * (n - n // 2)
    if rng.random() < 0.5:
        a.reverse()
elif kind == "peaks":
    a = [cap if rng.random() < 0.2 else 0 for _ in range(n)]
elif kind == "holes":
    a = [0 if rng.random() < 0.2 else cap for _ in range(n)]
elif kind == "waves":
    a = [cap if i % 2 == 0 else 0 for i in range(n)]
elif kind == "slope":
    a = sorted(a, reverse=rng.random() < 0.5)
if kind == "impossible":
    if sum(a) % n == 0 and n > 1:
        i = rng.randrange(n)
        a[i] += 1 if a[i] < cap else -1
else:
    r = sum(a) % n
    order = list(range(n))
    rng.shuffle(order)
    for i in order:
        take = min(r, a[i])
        a[i] -= take
        r -= take
        if r == 0:
            break
print(n)
print(*a)
