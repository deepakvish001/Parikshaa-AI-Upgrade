import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


m, n, kind = A[1], A[2], A[3]
top = 10**6
if kind == "tiny":
    pattern = arr(m, 1, 3)
    row = arr(n, 1, 5)
elif kind in ("planted", "big"):
    spread = rng.choice([4, 50]) if kind == "planted" else rng.choice([100, 200000])
    base = rng.randint(1, 20) if kind == "planted" else rng.randint(1, 500000)
    pattern = [base + rng.randint(0, spread) for _ in range(m)]
    row = []
    low = min(pattern)
    high = max(pattern)
    while len(row) < n:
        d = rng.randint(1 - low, min(top - high, 3 * spread))
        block = [c + d for c in pattern]
        rng.shuffle(block)
        if rng.random() < 0.5:
            block[rng.randrange(m)] = max(1, min(top, block[0] + rng.choice([1, -1])))
        row += block
    row = row[:n]
elif kind == "periodic":
    cycle = arr(max(1, m), 1, rng.choice([3, 1000]))
    pattern = cycle[:]
    d = rng.randint(0, 5)
    row = [cycle[i % m] + d for i in range(n)]
elif kind == "equal":
    pattern = [rng.randint(1, top)] * m
    row = [rng.randint(1, top)] * n
else:
    # "moments": same count, sum, squares; "two": same count, sum, sum of 2^c
    if kind == "moments":
        x, y = [1, 4, 6, 7], [2, 3, 5, 8]
    else:
        x, y = [4, 2, 2, 2, 2, 2], [3, 3, 3, 3, 1, 1]
    copies = max(1, m // len(x))
    step = 0 if kind == "moments" else 0
    pattern = [c + 10 for c in x] * copies
    m = len(pattern)
    row = []
    while len(row) + m <= n:
        d = rng.randint(0, 3)
        side = y if rng.random() < 0.8 else x
        for c in side:
            row += [c + 10 + d] * 1
        for _ in range(copies - 1):
            row += [c + 10 + d for c in side]
    row += arr(n - len(row), 1, 20)
print(len(pattern), len(row))
print(*pattern)
print(*row)
