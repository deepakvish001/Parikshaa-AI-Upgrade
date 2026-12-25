import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
cases = []


def bounds(n, m, r, c):
    most = (n * m - 1) // 2 - ((n - 1) // 2 if r % 2 else (n + 1) // 2)
    least = (m - 1) // 2 if c % 2 else (m + 1) // 2
    return least, most


def shaped(limit):
    n = rng.randrange(1, limit + 1, 2)
    m = rng.randrange(1, limit + 1, 2)
    r = rng.randint(1, n)
    c = rng.randint(1, m)
    if (r + c) % 2:
        c = c + 1 if c < m else c - 1
    c = max(c, 1)
    least, most = bounds(n, m, r, c)
    h = rng.choice([least, most, least - 2, most + 2, least + 1, most - 1, (least + most) // 2, rng.randint(least, max(least, most))])
    if rng.random() < 0.1:
        n += 1
    return (n, m, max(0, min(h, 125000)), r, c)


if kind == "all":
    n, m = A[2], A[3]
    cases = [(n, m, h, r, c) for r in range(1, n + 1) for c in range(1, m + 1) for h in range(n * m // 2 + 2)]
    cases = [cases[i] for i in range(A[4], len(cases), A[5])][:200]
elif kind == "mix":
    for _ in range(A[2]):
        if rng.random() < 0.15:
            n, m = rng.randint(1, 5), rng.randint(1, 5)
            cases.append((n, m, rng.randint(0, 12), rng.randint(1, n), rng.randint(1, m)))
        else:
            n, m, h, r, c = shaped(5)
            cases.append((n, m, h, min(r, n), min(c, m)))
elif kind == "many":
    total = 0
    while len(cases) < 500:
        case = shaped(A[2])
        if total + case[0] * case[1] > 250000:
            break
        total += case[0] * case[1]
        cases.append(case)
elif kind == "one":
    n, m, r, c, where = A[2], A[3], A[4], A[5], A[6]
    least, most = bounds(n, m, r, c)
    h = {"low": least, "under": least - 2, "high": most, "over": most + 2, "odd": most - 1, "mid": most - (most - least) // 4 * 2}[where]
    cases = [(n, m, max(0, min(h, 125000)), r, c)]
print(len(cases))
for c in cases:
    print(*c)
