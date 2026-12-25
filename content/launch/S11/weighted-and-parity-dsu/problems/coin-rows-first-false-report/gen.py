import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
print(n, q)
small = n <= 14
per = rng.choice([1, 2, 3, 4]) if small else rng.choice([1, 7, 64, 100, 1000])
slope = rng.randint(-3, 3) if small else rng.randint(-15000, 15000)
if kind in ("flat", "giant", "shifted", "needle"):
    per, slope = 1, 0
top = 4 if small else 10**4
pattern = [rng.randint(0, top) for _ in range(per)]
x = [0] + [slope * i + pattern[i % per] for i in range(1, n + 1)]

def report(a, b, length, d):
    print(1, a, b, length, max(-10**9, min(10**9, d)))

def true_block(longest):
    if n <= per:
        step = 0
    else:
        step = per * rng.randint(0, (n - 1) // per)
    length = rng.randint(1, min(longest, n - step))
    a = rng.randint(1, n - step - length + 1)
    b = a + step
    if rng.random() < 0.5:
        report(b, a, length, x[a] - x[b])
    else:
        report(a, b, length, x[b] - x[a])

def ask():
    if not small and rng.random() < 0.7:
        a = rng.randint(1, n)
        step = per * rng.randint(0, max(0, (n - a) // per))
        print(2, a, min(n, a + step))
    else:
        print(2, rng.randint(1, n), rng.randint(1, n))

if kind == "chain":
    m = min(n - 1, q // 2)
    for i in range(1, m + 1):
        report(i, i + 1, 1, 10**9)
    for i in range(q - m):
        print(2, 1, m + 1 if i % 2 == 0 else rng.randint(1, m + 1))
elif kind == "giant":
    for i in range(q):
        if i % 50 == 49:
            ask()
        else:
            report(1, 2, n - 1 - i % 2, 0)
elif kind == "shifted":
    for i in range(q):
        length = n - 1 - rng.randint(0, 5)
        a = rng.randint(1, n - length)
        report(a, a + 1, length, 0)
elif kind == "needle":
    half = n // 2
    spot = rng.randint(half // 3, half - 2)
    at = q // 2
    for i in range(q):
        if i == 0:
            report(spot, half + spot, 1, 7)
        elif i == at:
            report(1, half + 1, half, 0)
        else:
            ask()
else:
    lie = {"lies": 0.3, "random": 0.08}.get(kind, 0.0)
    late = q - rng.randint(1, max(1, q // 10)) if kind == "late" else -1
    for i in range(q):
        if rng.random() < (0.3 if kind != "asks" else 0.75) or i == q - 2:
            ask()
        elif small and rng.random() < lie:
            length = rng.randint(1, n)
            report(rng.randint(1, n - length + 1), rng.randint(1, n - length + 1), length, rng.randint(-4, 4))
        elif i == late or rng.random() < lie / 20:
            a = rng.randint(1, n)
            step = per * rng.randint(0, (n - a) // per)
            report(a, a + step, 1, x[a + step] - x[a] + 1)
        else:
            true_block(rng.choice([1, 3, n]) if kind != "halves" else n)
