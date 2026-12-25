import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "float":
    # two clients whose minutes per rupee differ by 1/9900 near 20000: equal in 32-bit float
    print(2, 60000, 0)
    print(100, 99)
    for c, total in ((1, 2000099), (2, 1980098)):
        for j in range(30000):
            print(c, total // 30000 + (j < total % 30000))
    sys.exit()

if kind in ("small", "equal", "nosetup"):
    n = rng.randint(1, A[2])
    m = rng.randint(n, max(n, A[3]))
    s = 0 if kind == "nosetup" else rng.randint(0, 4)
    rate = [rng.randint(1, 4) for _ in range(n)]
    owners = list(range(1, n + 1)) + [rng.randint(1, n) for _ in range(m - n)]
    times = [rng.randint(1, 5) for _ in range(m)]
    if kind == "equal":
        rate = [2] * n
        times = [3] * m
else:
    m = 6 * 10**4
    if kind == "singles":
        n = m = 75000
    elif kind == "float":
        n = 2
    elif kind == "one":
        n = 1
    else:
        n = A[2]
    s = 100 if kind in ("singles", "one", "big") else rng.randint(0, 100)
    owners = list(range(1, n + 1)) + [rng.randint(1, n) for _ in range(m - n)]
    if kind == "big":
        rate = [100] * n
        times = [100] * m
    elif kind == "ties":
        rate = [rng.choice([1, 2, 4]) for _ in range(n)]
        s = 0
        times = [rate[c - 1] * 5 for c in owners]
    else:
        rate = [rng.randint(1, 100) for _ in range(n)]
        times = [rng.randint(1, 100) for _ in range(m)]
rng.shuffle(owners) if kind != "ties" else None
print(n, len(owners), s)
print(*rate)
for c, t in zip(owners, times):
    print(c, t)
