import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, m, q, kind = A[1], A[2], A[3], A[4]
s = rng.randint(0, 3)
t = rng.randint(0, 10)
p = rng.randint(0, 3 * t + 3)
dmax = 6
if kind == "tight":
    d = arr(n, 1, dmax)
    e = t + rng.randint(0, sum(d) // 2 + 1)
elif kind == "open":
    d = arr(n, 1, dmax)
    e = 10**9
elif kind == "same":
    d = [rng.randint(1, 3)] * n
    e = t + d[0] * rng.randint(0, n)
elif kind == "huge":
    s, t, p = 100, rng.randint(0, 10**6), 10**12
    d = arr(n, 90000, 100000)
    e = 10**9
elif kind == "never":
    d = arr(n, 100, 1000)
    e = 10**9
else:
    d = arr(n, 1, dmax)
    e = t + rng.randint(0, sum(d) + 3)
order = sorted(d)
have, pen_now, clock = s, p, t
scores = [(have, pen_now)]
for x in order:
    if clock + x > e:
        break
    clock += x
    pen_now += clock
    have += 1
    scores.append((have, pen_now))
rivals = []
for _ in range(m):
    a, b = rng.choice(scores)
    if kind == "never" and rng.random() < 0.5:
        rivals.append((20100, rng.randint(0, 10**14)))
    elif rng.random() < 0.4:
        rivals.append((a, b))
    elif rng.random() < 0.5:
        rivals.append((a, max(0, min(10**14, b + rng.choice([-1, 1])))))
    else:
        rivals.append((max(0, min(20100, a + rng.randint(-1, 1))), max(0, min(10**14, b + rng.randint(-20, 20)))))
if kind == "never":
    targets = [rng.randint(1, max(1, m // 4)) for _ in range(q)]
elif q > 1000:
    targets = [rng.randint(1, m + 1) for _ in range(q)]
else:
    targets = [rng.choice([1, m + 1, rng.randint(1, m + 1)]) for _ in range(q)]
print(n, m, q)
print(s, p, t, e)
print(*d)
for a, b in rivals:
    print(a, b)
print(*targets)
