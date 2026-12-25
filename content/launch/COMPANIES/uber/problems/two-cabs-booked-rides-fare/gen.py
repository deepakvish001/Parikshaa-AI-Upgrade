import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, kind = A[0], A[1], A[2]
big = n >= 10
size = 6 if kind in ('tight', 'greedy', 'split') or not big else 30
def pt(s=size):
    return (rng.randint(0, s), 0 if kind == 'line' else rng.randint(0, s))
cabs = (*pt(), *pt())
if kind == 'split':
    cabs = (0, 0, 100, 100)
rows = []
if kind == 'decoy':
    # three large fares, each only as a cab's first ride, so at most two are ever earned
    cabs = (500, 500, 500, 500)
    for x, y in ((0, 0), (1000, 1000), (0, 1000)):
        rows.append((x, y, x, y, 0, 1000, rng.randint(9 * 10**8, 10**9)))
    for i in range(n - 3):
        x, y, u, v = (rng.randint(0, 1000) for _ in range(4))
        rows.append((x, y, u, v, 0, 100000, rng.randint(1, 10**6)))
    rng.shuffle(rows)
print(n)
for i in range(len(rows), n):
    p, d = pt(), pt()
    if kind == 'split':
        off = 100 if i % 2 else 0
        p, d = (p[0] + off, p[1] + off), (d[0] + off, d[1] + off)
    f = rng.randint(1, 20)
    E = rng.randint(0, 20 if not big else 200)
    L = E + rng.randint(0, 6 if not big else 30)
    if kind == 'tight':
        L = E + rng.randint(0, 2)
    if kind in ('loose', 'bigloose'):
        E, L = 0, 100000
    if kind == 'big':
        E, L, f = 0, 100000, rng.randint(9 * 10**8, 10**9)
    if kind == 'bigloose':
        f = 10**9
    if kind == 'wait':
        E = rng.randint(0, 40 if not big else 300)
        L = E + rng.randint(0, 4)
    if kind == 'greedy':
        L = rng.randint(0, 14 if not big else 60)
        E = 0
    rows.append((*p, *d, E, L, f))
print(*cabs)
for r in rows:
    print(*r)
