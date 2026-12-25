import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, k, p, late = A[1], A[2], A[3], A[4], A[5]
# Args: seed n m k p late. p >= 0: percent of rock, each camp starts at a random minute 0..late.
# p = -1: a long corridor, two camps that both set out very late (do not count minute by minute).
# p = -3: camp 1 sets out at 0; all other camps sit in its path and set out too late.
# p = -5: camp k spreads from the left end; other camps set out exactly when it arrives (they win)
#         or one minute later (they get nothing).
if p < 0:
    g = ["." * m for _ in range(n)]
    if p == -1:
        camps = [(1, 1, 1000000000), (1, m, 999999999)]
    elif p == -3:
        camps = [(1, 1, 0)] + [(1, c, 1000000000) for c in range(2, k + 1)]
    else:
        gap = (m - 1) // k
        camps = [(1, 1 + i * gap, i * gap + (i % 7 == 0)) for i in range(1, k)] + [(1, 1, 0)]
    print(n, m, len(camps))
    for row in g:
        print(row)
    for cp in camps:
        print(*cp)
    sys.exit()
rows = [["#" if rng.randint(1, 100) <= p else "." for _ in range(m)] for _ in range(n)]
land = [v for v in range(n * m) if rows[v // m][v % m] == "."]
if not land:
    rows[0][0] = "."
    land = [0]
spots = rng.sample(land, min(k, len(land)))
print(n, m, len(spots))
for row in rows:
    print("".join(row))
for v in spots:
    print(v // m + 1, v % m + 1, rng.randint(0, late))
