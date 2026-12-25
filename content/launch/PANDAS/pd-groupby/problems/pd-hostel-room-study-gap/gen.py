import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, total, kind = A[1], A[2], A[3]
print(t)
left = total
for i in range(t):
    n = left - (t - 1 - i) if i == t - 1 else rng.randint(1, max(1, 2 * left // (t - i) - 1))
    n = max(1, min(n, left - (t - 1 - i)))
    left -= n
    print(n)
    rooms = {"one": 1, "solo": 1000, "few": 3}.get(kind, max(1, n // 3))
    hi = {"ties": 2, "same": 0}.get(kind, 100)
    pool = rng.sample(range(1, 1001), min(rooms, 1000))
    for j in range(n):
        room = pool[j % len(pool)] if kind == "solo" else rng.choice(pool)
        h = 7 if kind == "same" else rng.randint(0, hi)
        print(f"s{j}", room, h)
