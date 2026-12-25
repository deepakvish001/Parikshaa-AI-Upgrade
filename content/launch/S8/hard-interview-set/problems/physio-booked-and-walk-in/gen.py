import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, top, longest = A[1], A[2], A[3]
# Args: seed n top longest [mode]. Modes: walk (no booked patients), bookedlast (walk-ins fill
# the early minutes and one booked patient needs most of the day), latefail (the last booked
# patient cannot fit), ties (only three finishing times), tight (finishing times close to the
# running total of the work)
if len(A) > 4 and A[4] != "walk":
    mode = A[4]
    rows = []
    if mode in ("bookedlast", "latefail"):
        for _ in range(n - 1):
            rows.append((rng.randint(1, longest), rng.randint(1, top // 2), 0))
        if mode == "bookedlast":
            rows.append((top - top // 50, top, 1))
        else:
            rows.pop()
            rows.append((top // 2, top, 1))
            rows.append((top // 2 + 1, top, 1))
        rng.shuffle(rows)
    elif mode == "ties":
        for _ in range(n):
            rows.append((rng.randint(1, longest), rng.choice([top // 3, top // 2, top]), int(rng.random() < 0.001)))
    else:
        total = 0
        for _ in range(n):
            t = rng.randint(1, longest)
            total += t
            b = int(rng.random() < 0.2)
            rows.append((t, min(top, total * 3 // 5 + rng.randint(0, longest)), b))
        rng.shuffle(rows)
    print(len(rows))
    for row in rows:
        print(*row)
    sys.exit()
print(n)
share = rng.choice([0.1, 0.3])
if len(A) > 4:
    share = 0.0
for _ in range(n):
    b = 1 if rng.random() < share else 0
    print(rng.randint(1, longest), rng.randint(max(1, top // 4), top), b)
