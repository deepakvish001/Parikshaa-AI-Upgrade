import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, L, q, kind, top = A[1], A[2], A[3], A[4], A[5]
def table(d):
    rows = [["0"] * m for _ in range(m)]
    for i in range(m):
        if kind == "full":
            rows[i] = ["1"] * m
        elif kind == "perm":
            pass
        elif kind == "thin":
            rows[i][rng.randrange(m)] = "1"
            if rng.random() < 0.3:
                rows[i][rng.randrange(m)] = "1"
        elif kind == "ring":
            rows[i][(i + 1) % m] = "1"
            if d == 0:
                rows[i][i] = "1"
        elif kind == "mostly":
            rows[i] = ["1" if rng.random() < 0.85 else "0" for _ in range(m)]
        else:
            rows[i] = ["1" if rng.random() < 0.45 else "0" for _ in range(m)]
    if kind == "perm":
        p = list(range(m))
        rng.shuffle(p)
        for i in range(m):
            rows[i][p[i]] = "1"
    return ["".join(r) for r in rows]
print(m, L, q)
for d in range(L):
    for row in table(d):
        print(row)
for i in range(q):
    if top <= 1000:
        n = rng.randint(0, top)
        if i == 0:
            n = top
    else:
        pick = i % 4
        if pick == 0:
            n = 10**18 - i
        elif pick == 1:
            n = (rng.randint(10**16, 10**18 - 100 * L) // L) * L + L - 1
        elif pick == 2:
            n = rng.randint(2**53, 10**18)
        else:
            n = rng.randint(1, 10**18)
    print(n, rng.randint(1, m))
