import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, bits, kind, top = A[1], A[2], A[3], A[4]


def few(most, k):
    v = 0
    for _ in range(k):
        v |= 1 << rng.randrange(most)
    return v


if kind == "one":
    crystal = [few(bits, 1) for _ in range(n)]
elif kind == "grow":
    # higher kinds appear only deeper in the cave
    crystal = [few(max(1, min(bits, 1 + i * bits // n)), rng.randint(0, 2)) for i in range(n)]
elif kind == "fall":
    crystal = [few(max(1, bits - i * bits // n), rng.randint(0, 2)) for i in range(n)]
elif kind == "ruler":
    crystal = [1 << min(bits - 1, ((i + 1) & -(i + 1)).bit_length() - 1) for i in range(n)]
elif kind == "ruler-back":
    crystal = [1 << (bits - 1 - min(bits - 1, ((i + 1) & -(i + 1)).bit_length() - 1)) for i in range(n)]
elif kind == "same":
    crystal = [2**bits - 1] * n
elif kind == "bare":
    crystal = [0] * n
elif kind == "cycle":
    crystal = [1 << (i % bits) for i in range(n)]
elif kind == "cycle-back":
    crystal = [1 << (bits - 1 - i % bits) for i in range(n)]
elif kind == "sparse":
    crystal = [few(bits, 1) if rng.random() < 0.3 else 0 for _ in range(n)]
elif kind == "waves":
    # blocks that rise by themselves; joining a few of them pays
    size = max(2, bits)
    crystal = []
    while len(crystal) < n:
        group = sorted(few(bits, rng.randint(1, 2)) for _ in range(rng.randint(1, size)))
        base = len(crystal) * bits // n
        crystal += [(1 << base) | v % (1 << base) if base > 0 and rng.random() < 0.9 else v for v in group]
    crystal = crystal[:n]
else:
    crystal = [rng.randrange(2**bits) for _ in range(n)]
if top < 0:
    sale = [-top] * n
elif kind in ("grow", "waves") and rng.random() < 0.5:
    sale = [rng.randint(0, top) if rng.random() < 0.3 else rng.randint(0, top // 10) for _ in range(n)]
else:
    sale = [rng.randint(0, top) for _ in range(n)]
print(n)
print(*crystal)
print(*sale)
