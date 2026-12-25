import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


# Args: seed n top [mode]. mode: rising, plateau (top and bottom values repeat),
# teeth (rising runs of length exactly L = top), valley (long fall then long rise).
def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, top = A[1], A[2]
mode = A[3] if len(A) > 3 else ""
if mode == "plateau":
    print(n, 2)
    r = []
    while len(r) < n:
        for v in range(1, rng.randint(3, 8)):
            r += [v] * rng.randint(1, 3)
    print(*r[:n])
elif mode == "teeth":
    print(n, top)
    r = []
    while len(r) < n:
        base = rng.randint(1, 10**6)
        r += range(base, base + top)
    print(*r[:n])
elif mode == "valley":
    print(n, rng.randint(2, 5))
    half = n // 2
    print(*[2 * (half - i) for i in range(half)], *[2 * i + 1 for i in range(n - half)])
elif mode == "rising":
    print(n, 2)
    print(*range(1, n + 1))
else:
    print(n, rng.randint(2, rng.choice([2, 3, 6])))
    print(*arr(n, 1, top))
