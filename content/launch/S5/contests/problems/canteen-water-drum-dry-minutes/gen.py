import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "random":
    C = rng.randint(1, 10)
    T = rng.randint(1, 60)
    visits = [(rng.randint(0, T), rng.randint(1, 8)) for _ in range(n)]
elif kind == "clash":
    C = rng.randint(3, 15)
    T = rng.randint(5, 40)
    times = [rng.randint(0, T) for _ in range(3)]
    visits = [(rng.choice(times), rng.randint(1, 9)) for _ in range(n)]
elif kind == "exact":
    C = rng.randint(2, 6)
    T = C * (n + 1)
    visits = [(C * (i + 1), C) for i in range(n)]
elif kind == "ends":
    C = rng.randint(1, 8)
    T = rng.randint(10, 50)
    visits = [(rng.choice([0, T]), rng.randint(1, 9)) for _ in range(n)]
elif kind == "huge":
    C = 10**9
    T = 10**12
    visits = [(rng.randint(0, T), rng.randint(1, 10**9)) for _ in range(n)]
elif kind == "spill":
    C = 1
    T = 10**12
    visits = [(rng.randint(0, 1000), 10**9) for _ in range(n)]
elif kind == "drynever":
    C = 10**9
    T = 10**9
    visits = [(rng.randint(0, T), rng.randint(1, 100)) for _ in range(n)]
else:
    C = rng.randint(1, 10**9)
    T = 10**12
    step = T // (n + 1)
    visits = [(step * (i + 1), rng.randint(1, C)) for i in range(n)]
rng.shuffle(visits)
print(C, T, len(visits))
for a, b in visits:
    print(a, b)
