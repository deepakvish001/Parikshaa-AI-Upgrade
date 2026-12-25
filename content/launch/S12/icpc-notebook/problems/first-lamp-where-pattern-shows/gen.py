import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, kind = A[1], A[2], A[3]
top = 2**30 - 1
if kind == "tiny":
    a = arr(n, 0, 7)
    hi = 7
elif kind == "bits":
    a = [rng.choice([0, 1, 2, 4, 8, 3]) for _ in range(n)]
    hi = 15
elif kind == "same":
    v = rng.randint(1, 15)
    a = [v] * n
    hi = 15
elif kind == "mid":
    a = arr(n, 0, 63)
    hi = 63
elif kind == "full":
    a = arr(n, 0, top)
    hi = top
elif kind == "rare":
    a = [1] * n
    for b in range(1, 30):
        a[rng.randrange(n)] = (1 << b) | rng.randrange(1 << b)
    hi = top
else:
    a = arr(n, 0, 2**29 - 1)
    hi = 2**29 - 1
print(n, q)
print(*a)
for _ in range(q):
    if kind == "anti":
        print(rng.randint(1, 20), (1 << 29) | rng.randrange(2**29))
        continue
    l = rng.randint(1, n)
    mode = rng.randrange(4)
    if mode == 0:
        x = rng.randint(0, hi)
    else:
        x = 0
        for _ in range(mode * 2):
            x ^= a[rng.randrange(l - 1, n)]
    print(l, x)
