import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind.startswith("full") else rng.randint(1, n)
    style = kind[4:] if kind.startswith("full") else kind
    if style == "mix":
        style = rng.choice(["small", "same", "teeth", "fall", "rise", "trap"])
    if style == "small":
        s = [rng.randint(1, 9) for _ in range(m)]
    elif style == "same":
        s = [rng.randint(1, 5)] * m
    elif style == "teeth":
        top = 1000000 if n > 100 else 20
        s = [rng.randint(top // 2, top) if i % rng.choice([2, 3]) else rng.randint(1, max(1, top // 20)) for i in range(m)]
    elif style == "fall":
        s = sorted([rng.randint(1, 1000000 if n > 100 else 30) for _ in range(m)], reverse=True)
    elif style == "rise":
        s = sorted([rng.randint(1, 1000000 if n > 100 else 30) for _ in range(m)])
    elif style == "one":
        s = [1000000] * m
    else:
        s = [rng.choice([1, 1, 2, 3, 15, 25]) for _ in range(m)]
    out += [str(m), " ".join(map(str, s))]
print("\n".join(out))
