import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, q, w, kind, big, take, plan = A[1], A[2], A[3], A[4], A[5], A[6], A[7], A[8]
if kind == "inner":
    # some growers with very many boxes and some with few: the limit is a middle group
    r = [big - rng.randint(0, 2) if rng.random() < 0.4 else rng.randint(0, max(1, big // 4)) for _ in range(n)]
    c = [rng.randint(0, take) for _ in range(m)]
elif kind == "equal":
    r = [big] * n
    c = [take] * m
elif kind == "two":
    r = [rng.choice([big, big - 1]) for _ in range(n)]
    c = [rng.choice([take, take - 1]) for _ in range(m)]
elif kind == "stairs":
    r = [min(big, i * big // max(1, n - 1)) for i in range(n)]
    c = [min(take, j * take // max(1, m - 1)) for j in range(m)]
    rng.shuffle(r)
    rng.shuffle(c)
elif kind == "zero":
    r = [rng.choice([0, 0, big]) for _ in range(n)]
    c = [rng.choice([0, 0, take]) for _ in range(m)]
else:
    r = [rng.randint(0, big) for _ in range(n)]
    c = [rng.randint(0, take) for _ in range(m)]
r = [max(0, x) for x in r]
c = [max(0, x) for x in c]
top = 10**5
print(n, m, q, w)
print(*r)
print(*c)
one, two = rng.randrange(n), rng.randrange(m)
for i in range(q):
    if plan == "growers":
        t = rng.choice([1, 2])
    elif plan == "markets":
        t = rng.choice([3, 4])
    elif plan == "up":
        t = rng.choice([1, 3])
    elif plan == "down":
        t = rng.choice([2, 4])
    elif plan == "blink":
        t = [1, 2, 3, 4][i % 4]
    elif plan == "climb":
        # one grower goes through the whole sorted list
        t = 1 if i % 5 else 4
    else:
        t = rng.randint(1, 4)
    side = r if t < 3 else c
    x = rng.randrange(len(side))
    if plan in ("blink", "climb") and i % 8 < 6:
        x = one if t < 3 else two
    if t % 2 == 1 and side[x] == top:
        t += 1
    elif t % 2 == 0 and side[x] == 0:
        t -= 1
    side[x] += 1 if t % 2 == 1 else -1
    print(t, x + 1)
