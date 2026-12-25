import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
cases = []
if kind == "small":
    for _ in range(t):
        n = rng.randint(1, 8)
        cases.append((n, rng.randint(1, n * (n + 1) // 2 + 2)))
elif kind == "edges":
    for _ in range(t):
        n = rng.randint(1, 9)
        most = n * (n + 1) // 2
        cases.append((n, max(1, rng.choice([n - 1, n, n + 1, most - 1, most, most + 1]))))
elif kind == "all":
    n = A[3]
    cases = [(n, k) for k in range(1, n * (n + 1) // 2 + 2)][:t]
else:
    total = 100000
    if kind == "many":
        for _ in range(t):
            n = rng.randint(1, total // t)
            most = n * (n + 1) // 2
            cases.append((n, rng.randint(max(1, n - 1), most + 1)))
    else:
        each = total // t
        for i in range(t):
            n = each
            most = n * (n + 1) // 2
            if kind == "middle":
                k = most // 2 + rng.randint(-n, n)
            elif kind == "near_most":
                k = most - rng.randint(0, 3)
            elif kind == "near_least":
                k = n + rng.randint(0, 3)
            elif kind == "over":
                k = rng.choice([most + 1, 10**10, n - 1])
            elif kind == "exact_most":
                k = most
            elif kind == "least":
                k = n
            else:
                k = rng.randint(n, most)
            cases.append((n, max(1, k)))
print(len(cases))
for n, k in cases:
    print(n, k)
