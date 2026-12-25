import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, total, kind, ks = A[1], A[2], A[3], A[4]
sizes = [1] * m
if kind == "even":
    for i in range(m):
        sizes[i] = total // m
elif kind == "onebig":
    sizes[rng.randrange(m)] = total - (m - 1)
elif kind == "mixed":
    left = total - m
    for i in range(m):
        take = rng.randint(0, left // max(1, (m - i) // 2 + 1))
        sizes[i] += take
        left -= take
else:
    for _ in range(total - m):
        sizes[rng.randrange(m)] += 1
count = sum(sizes)
racks = []
base = 0
for i in range(m):
    n = sizes[i]
    if kind == "dups":
        row = sorted(rng.randint(1, 3) for _ in range(n))
    elif kind == "layers":
        row = sorted(base + rng.randint(1, 1000) for _ in range(n))
        base += 1000
    elif kind == "far":
        row = sorted(rng.randint(10**9 - 10**6, 10**9) for _ in range(n))
    elif kind == "small":
        row = sorted(rng.randint(1, 20) for _ in range(n))
    elif kind == "stagger":
        row = [i + 1 + m * j for j in range(n)]
    else:
        row = sorted(rng.randint(1, 10**9) for _ in range(n))
    racks.append(row)
if kind == "layers":
    rng.shuffle(racks)
if ks == "one":
    k = 1
elif ks == "all":
    k = count
elif ks == "mid":
    k = (count + 1) // 2
elif ks == "high":
    k = max(1, count - rng.randint(0, 5))
else:
    k = rng.randint(1, count)
print(m, k)
for row in racks:
    print(len(row), *row)
