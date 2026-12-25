import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind = A[1]
cases = []
if kind == "small":
    for _ in range(A[2]):
        n = rng.randint(1, A[3])
        hi = rng.randint(1, A[4])
        cases.append(arr(n, 1, hi))
elif kind == "tall":
    # one short board or one long board among equal ones
    for n in range(2, 5):
        for x in range(1, 6):
            for y in range(1, 6):
                cases.append([x] * (n - 1) + [y])
                cases.append([y] + [x] * (n - 1))
elif kind == "big":
    n, lo, hi = A[2], A[3], A[4]
    a = arr(n, lo, hi)
    while n % 3 == 0 and sum(a) % 3:
        a[0] += 1 if a[0] < 10**9 else -1
    cases.append(a)
elif kind == "far":
    cases = [[1, 10**9], [10**9, 1], [1, 10**9 - 1], [5, 10**9, 10**9], [1, 1, 10**9, 10**9, 10**9, 10**9, 10**9]]
    for _ in range(100):
        cases.append(arr(2, 1, 10**9))
elif kind == "lonely":
    # all boards long but one
    n = A[2]
    a = [10**9] * n
    a[rng.randrange(n)] = 1
    while n % 3 == 0 and sum(a) % 3:
        a[0] -= 1
    cases.append(a)
elif kind == "equal":
    n = A[2]
    cases.append([rng.randint(1, 10**9)] * n)
elif kind == "bad":
    n = A[2]
    a = arr(n, 1, 10**9)
    while sum(a) % 3 == 0:
        a[0] = rng.randint(1, 10**9)
    cases.append(a)
elif kind == "many":
    left = 20000
    while left > 0 and len(cases) < 1000:
        n = min(left, rng.randint(1, A[2]))
        left -= n
        cases.append(arr(n, 1, A[3]))
print(len(cases))
for a in cases:
    print(len(a))
    print(*a)
