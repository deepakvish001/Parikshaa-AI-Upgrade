import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, kind = A[1], A[2], A[3]
B = 10**9
small = kind.startswith("s_")
if kind == "s_random":
    k = rng.randint(2, 8)
    a = arr(n, 0, k - 1)
elif kind == "s_two":
    k = 2
    a = arr(n, 0, 1)
elif kind == "s_half":
    k = rng.choice((6, 7, 10, 11))
    a = [(k // 2 + rng.randint(-1, 1)) % k for _ in range(n)]
elif kind == "s_wide":
    k = rng.randint(20, 1000)
    a = arr(n, 0, k - 1)
elif kind == "s_edges":
    k = rng.randint(5, 12)
    a = [rng.choice((0, 1, k - 1, k - 2)) for _ in range(n)]
elif kind == "random":
    k = B
    a = arr(n, 0, k - 1)
elif kind == "smallk":
    k = 7
    a = arr(n, 0, 6)
elif kind == "saw":
    k = B
    a = [(i * (B // 3 + 1)) % B for i in range(n)]
elif kind == "up":
    k = B
    a = [(i * (B - 1)) % B for i in range(n)]
elif kind == "half":
    k = B
    a = [B // 2 + rng.randint(-3, 3) for _ in range(n)]
elif kind == "zero":
    k = B
    a = [0] * n
elif kind == "flat":
    k = B
    a = [B // 2] * n
elif kind == "swing":
    k = B
    a = [1 if i % 2 else B - 1 for i in range(n)]
print(n, q, k)
print(*a)
for i in range(q):
    if small:
        l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
        if i == 0:
            l, r = 1, n
    elif i % 2:
        l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
    else:
        l, r = rng.randint(1, 1 + n // 100), n - rng.randint(0, n // 100)
        r = max(l, r)
    print(l, r)
