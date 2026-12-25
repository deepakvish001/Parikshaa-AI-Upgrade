import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
cases = []


def cost(n, m):
    need, total, many, w = n, 0, 1, 0
    while need and w < m:
        w += 1
        many = many * (m - w + 1) // w
        take = min(many, need)
        need -= take
        total += take * w
    return total if not need else None


def tight():
    while True:
        m = rng.randint(3, 16)
        n = rng.randint(3, min(600, 2 ** m - 1))
        c = cost(n, m)
        k = (c + m - 1) // m - rng.choice([0, 0, 0, 1])
        if k >= 1:
            return (n, k)


if kind == "tiny":
    for _ in range(A[2]):
        n = rng.randint(1, 7)
        cases.append((n, rng.randint(1, max(1, rng.choice([2, 3, 4, n])))))
elif kind == "tight":
    total = 0
    while len(cases) < 2000:
        n, k = tight()
        if total + n > 20000:
            break
        total += n
        cases.append((n, k))
elif kind == "mixed":
    total = 0
    while len(cases) < 2000:
        n = rng.randint(1, 60)
        if total + n > 20000:
            break
        total += n
        cases.append((n, rng.randint(1, rng.choice([2, 5, 40]))))
elif kind == "one":
    cases = [(A[2], A[3])]
elif kind == "few":
    cases = [(rng.randint(2000, 4000), rng.randint(2, 9000)) for _ in range(5)]
print(len(cases))
for n, k in cases:
    print(n, k)
