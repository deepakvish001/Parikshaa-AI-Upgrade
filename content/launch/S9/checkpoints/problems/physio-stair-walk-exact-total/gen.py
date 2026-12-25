import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
cases = []
if kind == "small":
    for i in range(q):
        n = rng.randint(1, 12)
        m = n // 2
        cases.append((n, rng.randint(0, m * m + 3)))
elif kind == "valid":
    for i in range(q):
        n = 2 * rng.randint(1, 7)
        m = n // 2
        cases.append((n, m + 2 * rng.randint(0, m * (m - 1) // 2)))
elif kind == "ends":
    for i in range(q):
        n = rng.randint(1, 14)
        m = n // 2
        cases.append((n, max(0, rng.choice([m, m * m, m - 2, m - 1, m * m + 2, m * m - 1, m * m - 2, 0]))))
else:
    n = 10**5 // q
    if n % 2:
        n -= 1
    m = n // 2
    for i in range(q):
        if kind == "top":
            s = m * m - 2 * (i % 3)
        elif kind == "low":
            s = m + 2 * rng.randint(0, 5)
        elif kind == "half":
            s = m + 2 * (m * (m - 1) // 4 + rng.randint(0, 100))
        elif kind == "over":
            s = m * m + rng.choice([2, 0, -1, 1, 10**9])
        else:
            s = m + 2 * rng.randint(0, m * (m - 1) // 2)
        cases.append((n, min(max(s, 0), 10**10)))
print(len(cases))
for n, s in cases:
    print(n, s)
