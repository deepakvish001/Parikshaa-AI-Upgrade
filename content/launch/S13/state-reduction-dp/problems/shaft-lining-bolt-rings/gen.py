import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, kind, top = A[1], A[2], A[3], A[4]
k = min(n, k)


def chain():
    """lengths, each a multiple of the one before, that fill at most n metres"""
    size = rng.randint(1, min(k, 3))
    total, out = 0, []
    while total + size <= n:
        out.append(size)
        total += size
        if 2 * size <= k and rng.random() < min(0.6, 5 * size / n):
            size *= rng.randint(2, min(k // size, rng.choice([2, 4, 6, 9, 12])))
    return out


price = [rng.randint(1, top) for _ in range(k)]
if kind in ("plan", "trap"):
    good = chain()
    n = sum(good)
    k = min(k, n)
    price = [rng.randint(top // 2 + 1, top) for _ in range(k)]
    rock = [rng.randint(top // 2, top) for _ in range(n)]
    plans = [good, good[::-1]] if kind == "trap" else [good]
    for plan in plans:
        d = 0
        for size in plan:
            price[size - 1] = rng.randint(1, 1 + top // 100)
            d += size
            if d < n:
                rock[d] = rng.randint(0, 1 + top // 100)
elif kind == "flat":
    price = [top] * k
    rock = [0] * n
elif kind == "full":
    price = [top] * k
    rock = [top] * n
elif kind == "free-rock":
    rock = [0] * n
elif kind == "few-soft":
    rock = [rng.randint(0, 2) if rng.random() < 0.15 else rng.randint(top // 2, top) for _ in range(n)]
elif kind == "by-metre":
    # the price of a metre is nearly the same for every length
    price = [min(top, (i + 1) * max(1, top // k) + rng.randint(0, 2)) for i in range(k)]
    rock = [rng.randint(0, 3) for _ in range(n)]
elif kind == "small":
    price = [rng.randint(1, 4) for _ in range(k)]
    rock = [rng.randint(0, 3) for _ in range(n)]
else:
    rock = [rng.randint(0, top) for _ in range(n)]
print(n, k)
print(*price)
if n > 1:
    print(*rock[1:n])
