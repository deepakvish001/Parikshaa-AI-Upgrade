import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: seed m n gap maxstay, or: seed mode (tie|long|burst|same|sides)
if isinstance(A[1], str):
    mode, rows = A[1], []
    if mode == "tie":  # the wanted room is taken and both sides are equally near
        m, t = 20001, 1
        mid = 10001
        rows = [(1, mid, 10**6) for _ in range(20001)]
    elif mode == "long":  # one room, a queue whose minutes pass 32 bits
        m = 1
        rows = [(10**9 - 5000 + i, 1, 10**6 - rng.randrange(100)) for i in range(5000)]
    elif mode == "burst":  # all rooms fall free at the same minute
        m = 20000
        t = 1
        for _ in range(4):
            rows += [(t, rng.randint(1, m), 100)] * m
            t += 100
        rows = rows[:80000]
    elif mode == "same":  # leaving minute equals an arrival minute
        m = 3
        t = 1
        for _ in range(30000):
            t += rng.choice((0, 0, 5, 10, 200))
            rows.append((t, rng.randint(1, 3), rng.choice((5, 10, 15))))
    else:  # sides: everybody asks for the first or the last room
        m = 5000
        t = 1
        for _ in range(60000):
            t += rng.randint(0, 1)
            rows.append((t, rng.choice((1, m)), rng.randint(1, 20000)))
    print(m, len(rows))
    for row in rows:
        print(*row)
    sys.exit()

m, n, gap, dmax = A[1], A[2], A[3], A[4]
print(m, n)
t = 1
for _ in range(n):
    t += rng.randint(0, gap)
    print(t, rng.randint(1, m), rng.randint(1, dmax))
