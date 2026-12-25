import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "small":
    d, k, m, r = rng.randint(1, 5), rng.randint(1, 3), rng.randint(1, 4), rng.randint(0, 6)
    people = [(rng.randint(0, 3 * n), rng.randint(0, 1), rng.randint(0, 15)) for _ in range(n)]
elif kind == "crowd":
    d, k, m, r = rng.randint(1, 3), rng.randint(1, 3), rng.randint(1, 3), rng.randint(0, 3)
    people = [(rng.randint(0, 3), int(rng.random() < 0.6), rng.randint(0, 40)) for _ in range(n)]
elif kind == "gone":
    d, k, m, r = 4, rng.randint(1, 3), 2, 3
    people = [(rng.randint(0, n), rng.randint(0, 1), rng.randint(0, 3)) for _ in range(n)]
elif kind == "patient":
    d, k, m, r = 10**5, rng.randint(1, 4), 1, 10**5
    people = [(10**9 - rng.randint(0, 1000), rng.randint(0, 1), 10**9) for _ in range(n)]
elif kind == "seniors":
    d, k, m, r = 2, max(1, n // 3), 5, 1
    people = [(rng.randint(0, n), int(i % 10 != 0), 10**9) for i in range(n)]
elif kind == "sparse":
    d, k, m, r = rng.randint(1, 100), 2, 3, 50
    people = [(rng.randint(0, 10**9), rng.randint(0, 1), rng.randint(0, 1000)) for _ in range(n)]
elif kind == "mass":
    d, k, m, r = 1000, 3, 7, 5000
    people = [(rng.randint(0, 100), rng.randint(0, 1), rng.randint(0, 10**9) if i % 20 == 0 else rng.randint(0, 50)) for i in range(n)]
else:
    d, k, m, r = rng.randint(1, 100), rng.randint(1, 10), rng.randint(1, 100), rng.randint(0, 100)
    people = [(rng.randint(0, 40 * n), rng.randint(0, 1), rng.randint(0, 5000)) for _ in range(n)]
people.sort(key=lambda p: p[0])
print(n, d, k, m, r)
for p in people:
    print(*p)
