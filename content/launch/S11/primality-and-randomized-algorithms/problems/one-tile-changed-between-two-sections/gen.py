import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind = A[1]
n, q = A[2], A[3]
PTE_A = [1, 4, 6, 7]
PTE_B = [2, 3, 5, 8]
queries = []
if kind in ("tiny", "few"):
    top = 3 if kind == "tiny" else 8
    colour = arr(n, 1, top)
    for _ in range(q):
        length = rng.randint(1, max(1, min(n, rng.choice([1, 2, 3, n]))))
        queries.append((rng.randint(1, n - length + 1), rng.randint(1, n - length + 1), length))
elif kind == "copy":
    half = n // 2
    top = rng.choice([3, 10, 100000])
    first = arr(half, 1, top)
    second = first[:]
    for i in range(0, half, rng.choice([3, 7, 50, 500])):
        second[i] = rng.randint(1, top)
    colour = first + second
    n = len(colour)
    for _ in range(q):
        length = rng.randint(1, half) if rng.random() < 0.5 else rng.randint(1, min(half, 12))
        a = rng.randint(1, half - length + 1)
        queries.append((a, a + half, length) if rng.random() < 0.5 else (a + half, a, length))
else:
    # blocks that agree in sum and in sum of squares, or cancel under XOR
    left, right = [], []
    shift = 0
    while 2 * (shift + 6) <= n:
        base = rng.randint(0, 90000) if kind != "pte0" else 0
        if kind == "parity":
            u, v = rng.sample(range(1, 50), 2)
            x, y = [u, u], [v, v]
        else:
            x, y = [base + c for c in PTE_A], [base + c for c in PTE_B]
            if kind == "forged":
                e = rng.randint(1, 1000)
                x, y = x + [base + 9 + e], y + [base + 11 + e]
        left.append(x)
        right.append(y)
        shift += len(x)
    colour = [c for block in left for c in block] + [c for block in right for c in block]
    n = len(colour)
    width = len(left[0])
    half = n // 2
    for _ in range(q):
        k = rng.randrange(len(left))
        many = 1 if rng.random() < 0.8 else rng.randint(1, len(left) - k)
        a = k * width + 1
        queries.append((a, a + half, many * width))
print(n, len(queries))
print(*colour)
for row in queries:
    print(*row)
