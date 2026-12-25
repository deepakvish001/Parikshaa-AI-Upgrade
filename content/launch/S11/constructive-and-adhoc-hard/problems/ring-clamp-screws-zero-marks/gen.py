import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind = A[1]
cases = []


def solvable(n, m, x):
    return (n, m, [-(x[i] + x[i - 1]) % m for i in range(n)])


def one(n, m, how):
    if how == "any":
        return (n, m, arr(n, 0, m - 1))
    x = arr(n, 0, m - 1)
    case = solvable(n, m, x)
    if how == "broken":
        a = case[2]
        j = rng.randrange(n)
        a[j] = (a[j] + 1) % m
    return case


def chain(n, m, c):
    # marks whose forced counts at t = 0 are c
    return (n, m, [-(c[i] + (c[i - 1] if i else 0)) % m for i in range(n)])


if kind == "small":
    for _ in range(A[2]):
        n = rng.randint(3, A[3])
        m = rng.randint(2, A[4])
        cases.append(one(n, m, rng.choice(["any", "good", "good", "good", "broken"])))
elif kind == "zero":
    for n in range(3, 7):
        for m in range(2, 6):
            cases.append((n, m, [0] * n))
            cases.append((n, m, [m - 1] * n))
elif kind == "big":
    n, m = A[2], A[3]
    cases.append(one(n, m, "good"))
elif kind == "bad":
    n, m = A[2], A[3]
    cases.append(one(n, m, "broken"))
elif kind == "skew":
    # even ring where the best t is far from 0
    n, m = A[2], A[3]
    c = [m - rng.randint(1, 5 * n) if i % 2 == 0 else m - rng.randint(1, n) for i in range(n)]
    c[n - 1] = 0
    cases.append(chain(n, m, c))
elif kind == "halfroot":
    # odd ring, even m, the second root is the cheaper one
    n, m = A[2], A[3]
    h = m // 2
    cases.append(solvable(n, m, [h + rng.randint(0, 3) if i == n - 1 else rng.randint(0, 3) for i in range(n)]))
    cases.append(solvable(n, m, [rng.randint(0, 3) for i in range(n)]))
elif kind == "far":
    # even ring solved by moving almost everything through t
    n, m = A[2], A[3]
    t = m - rng.randint(1, 1000)
    cases.append(solvable(n, m, [t if i % 2 else rng.randint(0, 3) for i in range(n)]))
elif kind == "many":
    left = 60000
    while left >= 3 and len(cases) < 1000:
        n = min(left, rng.randint(3, A[2]))
        left -= n
        cases.append(one(n, rng.randint(2, A[3]), rng.choice(["good", "good", "any"])))
print(len(cases))
for n, m, a in cases:
    print(n, m)
    print(*a)
