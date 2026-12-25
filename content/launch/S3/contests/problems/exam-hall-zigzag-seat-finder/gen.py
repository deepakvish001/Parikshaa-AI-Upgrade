import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
out = []
if kind == "small":
    for _ in range(A[2]):
        a, b = rng.randint(1, 6), rng.randint(1, 6)
        out.append((a, b, rng.randint(1, 60)))
elif kind == "edges":
    for _ in range(A[2]):
        a, b = rng.randint(1, 5), rng.randint(1, 5)
        m = rng.randint(1, 8)
        out.append((a, b, max(1, m * (a + b) + rng.choice([-1, 0, 1, a, a + 1]))))
elif kind == "large":
    for _ in range(A[2]):
        out.append((rng.randint(1, 10**9), rng.randint(1, 10**9), rng.randint(1, 10**15)))
elif kind == "narrow":
    for _ in range(A[2]):
        out.append((rng.randint(1, 3), rng.randint(1, 3), rng.randint(10**15 - 10**6, 10**15)))
else:
    for _ in range(A[2]):
        a, b = rng.randint(10**9 - 5, 10**9), rng.randint(10**9 - 5, 10**9)
        m = rng.randint(1, 400000)
        out.append((a, b, m * (a + b) + rng.choice([-1, 0, 1, a, a + 1])))
print(len(out))
for q in out:
    print(*q)
