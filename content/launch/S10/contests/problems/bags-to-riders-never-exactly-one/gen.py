import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
S = 2 * 10**5
cases = []
if kind == "small":
    for _ in range(A[2]):
        while True:
            n, k = rng.randint(1, 8), rng.randint(1, 6)
            if rng.random() < 0.25:
                k = n if n <= 6 else 6
            if k ** n <= 8000:
                break
        cases.append((n, k))
elif kind == "mid":
    for _ in range(A[2]):
        cases.append((rng.randint(1, A[3]), rng.randint(1, A[3])))
elif kind == "huge":
    for _ in range(A[2]):
        cases.append((rng.randint(10**9 - 10**6, 10**9), S // A[2] - rng.randint(0, 3)))
elif kind == "equal":
    for _ in range(A[2]):
        k = S // A[2]
        cases.append((k, k))
elif kind == "near":
    for _ in range(A[2]):
        k = S // A[2] - rng.randint(0, 5)
        cases.append((max(1, k + rng.randint(-2, 2)), k))
elif kind == "fixed":
    cases.append((A[2], A[3]))
else:
    for _ in range(A[2]):
        k = rng.randint(1, A[3])
        cases.append((rng.choice([2 * k, 2 * k - 1, k, k + 1, 10**9, rng.randint(1, 10**9)]), k))
print(len(cases))
for n, k in cases:
    print(n, k)
