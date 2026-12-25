import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


m, k, top, big, kind = A[1], A[2], A[3], A[4], A[5]
v = arr(m, 1, top)
c = arr(m, 1, big)
if kind == "saw":
    v = [rng.randint(1, max(1, top // 2)) if i % 2 else rng.randint(max(1, top // 2), top) for i in range(m)]
elif kind == "hill":
    v = [1 + (top - 1) * min(i, m - 1 - i) // max(1, m) for i in range(m)]
elif kind == "valley":
    v = [top - (top - 1) * min(i, m - 1 - i) // max(1, m) for i in range(m)]
elif kind == "grow":
    c = [1 + (big - 1) * i // m for i in range(m)]
elif kind == "ones":
    c = [1] * m
elif kind == "nest":
    c = [1 + (i & -i) % big for i in range(1, m + 1)]
elif kind == "two":
    v = [rng.choice([1, top]) for _ in range(m)]
elif kind == "same":
    v = [top] * m
left = sum(c) - 1
who = rng.randint(0, 1)
if left > k * 10**6:
    k = left // 10**6 + 1
k = min(k, left)
t = []
if k and left >= 3 * k and (kind in ("grow", "nest", "saw") or left > 300 * k):
    base = left // k
    t = [base] * k
    for i in range(left - base * k):
        t[i] += 1
    calm = kind in ("grow", "nest", "saw")
    room = min(base - 1, 10**6 - base - 2)
    room = max(0, room // 200 if calm and k > 1000 else room)
    for i in range(0, k - 1, 2):
        d = rng.randint(-room, room)
        t[i] += d
        t[i + 1] -= d
elif k:
    cuts = sorted(rng.sample(range(1, left), k - 1))
    t = [b - a for a, b in zip([0] + cuts, cuts + [left])]
rows = []
for x in t:
    who = 1 - who if kind != "two" else rng.randint(0, 1)
    letter = "AB"[who]
    while x > 10**6:
        rows.append((letter, 10**6))
        x -= 10**6
    rows.append((letter, x))
print(m, len(rows))
for a, b in zip(v, c):
    print(a, b)
for letter, x in rows:
    print(letter, x)
