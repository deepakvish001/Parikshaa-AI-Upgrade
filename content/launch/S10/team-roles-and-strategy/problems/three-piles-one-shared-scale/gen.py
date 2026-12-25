import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "one":
    sizes = [n, 0, 0]
    rng.shuffle(sizes)
elif kind == "two":
    a = rng.randint(0, n)
    sizes = [a, 0, n - a]
else:
    a = rng.randint(0, n)
    b = rng.randint(0, n - a)
    sizes = [a, b, n - a - b]
    if kind in ("falling", "rising", "hidden", "max", "equal", "steps"):
        sizes = [n // 3, n // 3, n - 2 * (n // 3)]
print(*sizes)
for size in sizes:
    for i in range(size):
        if kind == "falling":
            d, w = 1 + i * 999 // max(1, size), 1000 - i * 999 // max(1, size)
        elif kind == "rising":
            d, w = 1000 - i * 999 // max(1, size), 1 + i * 999 // max(1, size)
        elif kind == "hidden":
            d, w = (rng.randint(1, 3), rng.randint(20, 30)) if i % 5 == 4 else (rng.randint(3, 6), rng.randint(1, 2))
        elif kind == "max":
            d, w = 1000, 1000
        elif kind == "equal":
            x = rng.randint(1, 4)
            d, w = x, x
        elif kind == "steps":
            d, w = rng.randint(995, 1000), rng.randint(995, 1000)
        elif kind == "big":
            d, w = rng.randint(1, 1000), rng.randint(1, 1000)
        else:
            d, w = rng.randint(1, 6), rng.randint(1, 6)
        print(d, w)
