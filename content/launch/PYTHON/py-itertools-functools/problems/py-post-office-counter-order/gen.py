import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
names = set()
while len(names) < n:
    names.add("".join(rng.choice("abcdefgh") for _ in range(rng.randint(1, 4 if n < 50 else 8))))
names = sorted(names)
rng.shuffle(names)
x = rng.randint(0, 20)
rows = []
if kind == "close":
    base = 10**18 - 1000
    ordered = sorted(names, reverse=True)
    rows = [(ordered[i], 2, base + i) for i in range(n)]
    rng.shuffle(rows)
else:
    for name in names:
        if kind == "same":
            k = rng.randint(1, 3)
            m, p = rng.choice([(2, k), (3, 2 * k), (4, 3 * k)]) if rng.random() < 0.5 else (2, 1)
        elif kind == "ones":
            m, p = rng.choice([1, 1, 2, 3]), rng.randint(1, 6)
        elif kind == "zeros":
            m, p = rng.randint(2, 4), rng.choice([0, 0, 1, 5])
        elif kind == "big":
            m, p, x = 9, rng.randint(10**17, 10**18), 10**9
        elif kind == "mixed":
            m, p = rng.randint(1, 9), rng.randint(1, 10**18)
        else:
            m, p = rng.randint(1, 5), rng.randint(0, 9)
            if m == 1 and p == 0:
                p = 1
        rows.append((name, m, p))
print(n, x)
for r in rows:
    print(*r)
