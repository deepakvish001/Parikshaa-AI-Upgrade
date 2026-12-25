import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
print(n, q)
k = rng.choice([2, 3, 4, 6, 12, 30]) if n < 100 else rng.choice([2310, 999983, 600000000])
top = 8 if n < 100 else 10**9
pos = [rng.randrange(k if kind == "wheel" else top) for _ in range(n + 1)]
if kind == "plain":
    pos = sorted(pos)

def note(a, b):
    if kind == "plain":
        if pos[a] > pos[b]:
            a, b = b, a
        print(1, a, b, pos[b] - pos[a])
    elif kind == "wheel":
        d = (pos[b] - pos[a]) % k + k * rng.randrange(0, max(1, min(4, (top - k) // k)))
        print(1, a, b, min(d, 10**9))
    else:
        print(1, a, b, rng.randint(0, top))

if kind in ("chain", "rchain", "bigchain", "lateloop"):
    m = min(n - 1, q // 2)
    for i in range(1, m + 1):
        d = 10**9 if kind == "bigchain" else rng.randint(0, top)
        if kind == "rchain":
            print(1, i + 1, i, d)
        else:
            print(1, i, i + 1, d)
    for i in range(q - m):
        if kind == "lateloop" and i % 100 == 0:
            print(1, m + 1, 1, rng.choice([0, 6, 12]))
        else:
            a, b = (1, m + 1) if i % 2 == 0 else (m + 1, 1)
            print(2, a, b)
else:
    for i in range(q):
        a = rng.randint(1, n)
        b = rng.randint(1, n)
        if kind == "self" and rng.random() < 0.5:
            b = a
        if rng.random() < (0.25 if kind == "asks" else 0.6):
            note(a, b)
        else:
            print(2, a, b)
