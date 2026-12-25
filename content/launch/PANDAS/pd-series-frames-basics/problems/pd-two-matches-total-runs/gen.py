import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, m, kind = A[1], A[2], A[3]
pool = ["p%d" % i for i in range(1, 2 * m + 3)]
print(t)
for _ in range(t):
    a = m if kind == "full" else rng.randint(1, m)
    b = m if kind == "full" else rng.randint(1, m)
    first = rng.sample(pool, a)
    if kind == "same":
        second = list(first)
    elif kind == "shuffled":
        second = list(first)
        rng.shuffle(second)
    elif kind == "apart":
        rest = [p for p in pool if p not in first]
        second = rng.sample(rest, min(b, len(rest)))
    else:
        second = rng.sample(pool, b)
    k = m if kind == "full" else rng.randint(1, m)
    print(a, len(second), k)
    for name in first + second:
        print(name, rng.choice([0, 0, 200]) if kind == "zeros" else rng.randint(0, 200))
    print(*[rng.choice(pool) for _ in range(k)])
