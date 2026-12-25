import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
def fib(limit):
    x, y = 1, 1
    while x + y <= limit:
        x, y = y, x + y
    return y, x
if kind == "small":
    t = rng.randint(1, 8)
    rows = [(rng.randint(1, 40), rng.randint(1, 40)) for _ in range(t)]
elif kind == "ties":
    base = rng.choice([(5, 3), (8, 5), (9, 6), (7, 7)])
    rows = []
    for _ in range(rng.randint(3, 8)):
        k = rng.randint(1, 9)
        p = (base[0] * k, base[1] * k)
        rows.append(p if rng.random() < 0.5 else (p[1], p[0]))
elif kind == "swapped":
    rows = []
    for _ in range(rng.randint(2, 7)):
        x = rng.randint(1, 50)
        rows.append((x, x + rng.randint(1, 50)))
    rows.append((89, 55))
    rng.shuffle(rows)
elif kind == "big":
    rows = [(rng.randint(1, 10**12), rng.randint(1, 10**12)) for _ in range(20000)]
elif kind == "thin":
    rows = [(10**12 - rng.randint(0, 99), rng.randint(1, 3)) for _ in range(20000)]
else:
    big, small = fib(10**12)
    rows = [(10**12, 1)] * 10000 + [(small, big)] * 9999 + [(big, small)]
    rng.shuffle(rows)
print(len(rows))
for a, b in rows:
    print(a, b)
