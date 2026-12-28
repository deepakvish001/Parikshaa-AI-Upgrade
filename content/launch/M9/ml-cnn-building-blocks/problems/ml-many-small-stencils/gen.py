import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, size, kind = A[0], A[1], A[2], A[3]


def tenths(count, low, high):
    return " ".join("%.1f" % (rng.randint(low, high) / 10) for _ in range(count))


print(t)
for _ in range(t):
    C, H, W, n = rng.randint(1, 3), rng.randint(2, size), rng.randint(2, size), rng.randint(1, 4)
    widths = [rng.randint(1, 3) for _ in range(n)]
    if kind == "wide":
        C, H, W, n, widths = 8, size, size + 9, 3, [16, 16, 12]
    if kind == "deep":
        C, H, W, n, widths = 1, size + 17, size, 4, [16, 16, 16, 8]
    if kind == "one":
        C, widths = 1, [1] * n
    if kind == "grow":
        C, widths = rng.randint(2, 4), [rng.randint(1, 5) for _ in range(n)]
    low = -20 if kind != "wide" else -12
    print(C, H, W, n)
    print(*widths)
    for _ in range(C * H):
        print(*(rng.randint(0, 9) for _ in range(W)))
    for I, O in zip([C] + widths, widths):
        for _ in range(O):
            print(tenths(9 * I, low, -low))
        print(tenths(O, -20, 20))
