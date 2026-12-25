import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, kind = A[1], A[2], A[3]
top = 10**6
big = 9  # short numbers keep the largest inputs small
seats = arr(n, 1, 6)
if kind == "equal":
    seats = [4] * n
if kind in ("lastbig", "leaving"):
    seats = [1] * (n - 1) + [big]
if kind == "wide":
    seats = arr(n, 1, top)
ev = []
num = n
for _ in range(q):
    r = rng.random()
    if kind == "lastbig":
        ev.append(("R", big))
    elif kind == "leaving":
        if r < 0.3:
            ev.append(("L", rng.randint(1, max(1, n - 1))))
        else:
            ev.append(("R", big))
    elif kind == "joins" and r < 0.6:
        ev.append(("J", rng.randint(1, 6)))
        num += 1
    elif r < 0.15:
        ev.append(("J", rng.randint(1, top if kind == "wide" else 6)))
        num += 1
    elif r < (0.55 if kind == "leaves" else 0.3):
        ev.append(("L", rng.randint(1, num + (2 if num < 199998 else 0))))
    else:
        g = rng.randint(1, top if kind == "wide" else 7)
        if kind == "equal":
            g = rng.choice([4, 4, 5, 3])
        ev.append(("R", g))
print(n, q)
print(*seats)
for k, v in ev:
    print(k, v)
