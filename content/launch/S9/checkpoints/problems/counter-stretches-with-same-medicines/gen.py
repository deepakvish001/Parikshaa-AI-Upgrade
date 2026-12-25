import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, k, kind = A[1], A[2], A[3]
if kind == "random":
    a = arr(n, 1, k)
    b = arr(n, 1, k)
elif kind == "same":
    a = arr(n, 1, k)
    b = a[:]
elif kind == "local":
    # given is ordered with small blocks shuffled, plus a few wrong entries
    a = arr(n, 1, k)
    b = a[:]
    i = 0
    while i < n:
        j = i + rng.randint(1, 5)
        block = b[i:j]
        rng.shuffle(block)
        b[i:j] = block
        i = j
    for _ in range(n // 50 + (n > 6)):
        b[rng.randrange(n)] = rng.randint(1, k)
elif kind == "reversed":
    a = arr(n, 1, k)
    b = a[::-1]
elif kind == "twice":
    # pairs x x against y y: XOR cannot see the difference
    a, b = [], []
    while len(a) < n:
        x, y = rng.randint(1, k), rng.randint(1, k)
        a += [x, x]
        b += [y, y]
    a, b = a[:n], b[:n]
elif kind == "sums":
    # 1 4 against 2 3: the sums of codes agree
    a, b = [], []
    while len(a) < n:
        x = rng.randint(1, max(1, k - 3))
        a += [x, x + 3]
        b += [x + 1, x + 2]
    a, b = a[:n], b[:n]
elif kind == "one_code":
    a = [k] * n
    b = [k] * n
print(n)
print(*a)
print(*b)
