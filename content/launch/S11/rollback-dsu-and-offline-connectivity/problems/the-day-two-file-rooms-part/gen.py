import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, d, k, kind = A[1], A[2], A[3], A[4], A[5]
def room():
    return rng.randint(1, n)
names = list(range(1, n + 1))
rng.shuffle(names)
doors = []
pairs = []
if kind in ("path", "pathrev", "pathmix"):
    m = n - 1
    d = min(d, m)
    doors = [(names[i], names[i + 1]) for i in range(m)]
    if kind == "pathrev":
        doors.reverse()
    if kind == "pathmix":
        rng.shuffle(doors)
    pairs = [(names[rng.randint(0, n // 20)], names[n - 1 - rng.randint(0, n // 20)]) for _ in range(k)]
elif kind == "star":
    m = n - 1
    d = min(d, m)
    doors = [(names[0], names[i]) for i in range(1, n)]
    rng.shuffle(doors)
    pairs = [(room(), room()) for _ in range(k)]
elif kind == "pyramid":
    step = 1
    while step < n:
        for i in range(0, n - step, 2 * step):
            doors.append((names[i], names[i + step]))
        step *= 2
    doors.reverse()
    m = len(doors)
    d = min(d, m)
    pairs = [(room(), room()) for _ in range(k)]
elif kind == "islands":
    half = max(1, n // 2)
    for _ in range(m):
        lo, hi = (1, half) if rng.random() < 0.5 or half == n else (half + 1, n)
        doors.append((rng.randint(lo, hi), rng.randint(lo, hi)))
    pairs = [(room(), room()) for _ in range(k)]
else:
    doors = [(room(), room()) for _ in range(m)]
    pairs = [(room(), room()) for _ in range(k)]
if kind == "alld":
    d = m
if kind == "nod":
    d = 0
print(n, m, d, k)
for u, v in doors:
    print(u, v)
for x, y in pairs:
    print(x, y)
