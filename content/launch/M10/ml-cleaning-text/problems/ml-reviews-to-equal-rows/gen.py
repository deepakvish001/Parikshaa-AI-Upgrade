import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, size, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    if kind == "big":
        pool = ["".join(rng.choice("abcdefghiklmnoprstuv") for _ in range(rng.randint(4, 7))) for _ in range(size // 4)]
        a, b, width = size // 20, size // 40, 24
        least, most = 2, size // 10
    elif kind == "long":
        pool = ["".join(rng.choice("aeiknrst") for _ in range(rng.randint(3, 5))) for _ in range(size // 8)]
        a, b, width = size // 500, size // 500, 200
        least, most = 1, 50000
    else:
        pool = ["".join(rng.choice("abc") for _ in range(rng.randint(1, 3))) for _ in range(rng.randint(2, 10))]
        a, b, width = rng.randint(1, 5), rng.randint(1, 4), rng.randint(1, 6)
        least, most = rng.randint(1, 3), rng.randint(1, 8)
        if kind == "strict":
            least = rng.randint(3, 6)
        if kind == "one":
            width = 1
    out.append("%d %d %d %d %d" % (a, b, least, most, width))
    for i in range(a + b):
        if kind == "big":
            k = rng.randint(4, 14) if i < a else rng.randint(0, 40)
        elif kind == "long":
            k = rng.randint(150, 250)
        else:
            k = rng.randint(0, 9)
        row = [pool[int(len(pool) * rng.random() ** 2)] for _ in range(k)]
        if i >= a:
            row = [w if rng.random() < 0.8 else w[::-1] + "z" for w in row]
        out.append(" ".join([str(k)] + row))
print("\n".join(out))
