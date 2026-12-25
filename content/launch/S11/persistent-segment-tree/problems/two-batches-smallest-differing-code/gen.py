import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, top, kind = A[1], A[2], A[3], A[4]
half = n // 2
if kind == "mirror":
    first = arr(half, 1, top)
    second = first[:]
    rng.shuffle(second)
    a = first + second + arr(n - 2 * half, 1, top)
elif kind == "swap":
    a = []
    while len(a) + 8 <= n:
        base = rng.randint(1, max(1, top - 6))
        d = rng.randint(1, 3)
        four = [base, base + 2 * d, base + d, base + d]
        a += four
        a += four
    a += arr(n - len(a), 1, top)
elif kind == "one":
    block = sorted(arr(half, 1, max(1, top - 1)))
    a = block + block + arr(n - 2 * half, 1, top)
    if half:
        a[half + block.index(block[-1])] = top
elif kind == "same":
    a = [top] * n
else:
    a = arr(n, 1, top)
print(n, q)
print(*a)


def span():
    return sorted((rng.randint(1, n), rng.randint(1, n)))


for i in range(q):
    l1, r1 = span()
    l2, r2 = span()
    roll = rng.random()
    if kind in ("mirror", "one") and half and roll < 0.85:
        cut = 0 if kind == "one" or rng.random() < 0.7 else rng.randint(0, min(2, half - 1))
        l1, r1, l2, r2 = 1, half - cut, half + 1, 2 * half - cut
    elif kind == "swap" and n >= 8:
        s = 8 * rng.randrange(n // 8) if rng.random() < 0.5 else 0
        size = rng.choice([4, 2, 8])
        l1, r1, l2, r2 = s + 1, s + 2, s + 3, s + 4
        if size != 2:
            l1, r1 = s + 1, s + size // 2
            l2, r2 = s + size // 2 + 1, s + size
    elif roll < 0.15:
        l2, r2 = l1, r1
    elif roll < 0.55:
        size = r1 - l1 + 1
        l2 = rng.randint(1, n - size + 1)
        r2 = l2 + size - 1
    print(l1, r1, l2, r2)
