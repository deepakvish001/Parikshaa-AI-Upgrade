import random
import sys

# Modes (Args: seed mode):
#   blocks: runs of equal pages so many neighbouring volumes tie
#   spike: one huge first chapter, then small ones
#   dip: small random pages with one huge chapter in the middle
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


if A[1] in ("blocks", "spike", "dip"):
    mode, n = A[1], 2000
    if mode == "blocks":
        p = []
        while len(p) < n:
            p += [rng.randint(1, 4)] * rng.randint(5, 40)
        p = p[:n]
    elif mode == "spike":
        p = [10**6] + arr(n - 1, 1, 1000)
    else:
        p = arr(n, 1, 1000)
        p[n // 2] = 10**6
    print(n)
    print(*p)
    sys.exit()

n, kind = A[1], A[2]
print(n)
if kind == "same":
    print(*[7] * n)
elif kind == "rise":
    print(*[min(10**6, i + 1) for i in range(n)])
elif kind == "fall":
    print(*[10**6 - i for i in range(n)])
else:
    top = 3 if kind == "tiny" else 10**6
    print(*arr(n, 1, top))
