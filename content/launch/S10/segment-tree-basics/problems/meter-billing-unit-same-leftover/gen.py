import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
step = rng.choice((2, 3, 4, 6, 12))
def val():
    if kind in ("steps", "long", "ends"):
        big = 6 if n < 100 else 80000000
        return 5 + 12 * rng.randint(0, big)
    if kind == "small":
        return rng.randint(0, 12)
    if kind == "equal":
        return 7
    if kind == "two":
        return rng.choice((0, 10**9))
    if kind == "multiples":
        return step * rng.randint(0, 8)
    return rng.randint(0, 10**9)
a = [val() for _ in range(n)]
print(n, q)
print(*a)
for k in range(q):
    if kind != "long" and k < q - 1 and rng.random() < (0.1 if kind == "ends" else 0.4):
        i = rng.choice((1, n, rng.randint(1, n)))
        x = val()
        if n < 100 and rng.random() < 0.25:
            x = rng.randint(0, 12)
        print(1, i, x)
    else:
        l = rng.randint(1, n)
        r = rng.randint(1, n)
        l, r = min(l, r), max(l, r)
        if kind in ("long", "ends") and n > 5:
            l, r = rng.randint(1, 3), n - rng.randint(0, 2)
        print(2, l, r)
