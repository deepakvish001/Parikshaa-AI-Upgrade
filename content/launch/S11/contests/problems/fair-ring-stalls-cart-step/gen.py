import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
big = [963761198400, 10**12, 2 * 3 * 5 * 7 * 11 * 13 * 17 * 19 * 23 * 29 * 31, 999999999989, 999983 * 999979, 2**39, 999983 * 999983, 735134400 * 1000]
if kind == "small":
    n = rng.randint(1, n)
elif kind == "rich":
    n = rng.choice([12, 30, 60, 72, 210, 360, 840, 2310, 4096, 9973])
elif kind == "fixed":
    cases = [(10**12, 10**12, 1), (10**12, 10**12, 10**12), (999999999989, 999999999989, 2), (999983 * 999983, 999983 * 999983, 999983)]
    print(*cases[n])
    sys.exit()
else:
    n = big[n % len(big)]
L = rng.randint(1, n)
m = rng.randint(1, n)
if kind != "small":
    divs = [d for d in range(1, int(n**0.5) + 1) if n % d == 0]
    divs += [n // d for d in divs]
    m = rng.choice(divs)
    if rng.random() < 0.3:
        m = min(n, m + 1)
if kind == "full":
    L = n
    m = rng.choice([1, 2, 3, 100, n // 2 or 1])
if kind == "half":
    L = n - n // rng.randint(2, 9)
    m = rng.choice([2, 7, 1000, max(1, n // 6)])
print(n, L, m)
