import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, top, kind = A[1], A[2], A[3], A[4]
if kind == "equal":
    w = [top] * n
elif kind == "ladder":
    steps = []
    x = 1
    while x <= top:
        steps.append(x)
        x = 3 * x + 1
    w = [steps[i % len(steps)] for i in range(n)]
elif kind == "tight":
    steps = []
    x, s = 1, 0
    while x <= top:
        steps.append(x)
        s += x
        x = s + rng.randrange(0, 2)
    w = [rng.choice(steps) for _ in range(n)]
elif kind == "ones":
    w = [1] * n
    for _ in range(max(1, n // 200)):
        w[rng.randrange(n)] = rng.randint(top // 2 + 1, top)
elif kind == "two":
    w = [rng.choice([1, top]) for _ in range(n)]
elif kind == "high":
    w = arr(n, max(1, top - 100), top)
else:
    w = arr(n, 1, top)
print(n, q)
print(*w)
for i in range(q):
    l = rng.randint(1, n)
    r = rng.randint(1, n)
    if l > r:
        l, r = r, l
    if kind in ("ladder", "tight", "ones", "high") and i % 2 == 0:
        l, r = rng.randint(1, max(1, n // 20)), rng.randint(max(1, n - n // 20), n)
        if l > r:
            l, r = 1, n
    print(l, r)
