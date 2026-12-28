import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

def make_case(seed, kind, n):
    r = random.Random(seed)
    level = 10 ** r.uniform(2, 4)
    slope = r.choice([-1, 1]) * r.uniform(0.25, 0.6) / n
    if kind == 2:
        slope = 0.0
    week = [r.uniform(-0.3, 0.3) for _ in range(7)]
    shake = 0.01 if kind == 1 else 0.04
    wild = 0 if kind == 1 else max(3, round((0.13 if kind == 3 else 0.08) * n))
    sales = []
    for i in range(n + 14):
        v = 1 + slope * (i - n / 2) + week[i % 7] + r.gauss(0, shake)
        sales.append(max(0, round(level * v)))
    days = r.sample(range(n), wild)
    if kind != 1:
        days[0] = n - r.randint(1, 7)
    for i in sorted(set(days)):
        sales[i] = 0 if r.random() < 0.25 else round(sales[i] * r.uniform(2.5, 6))
    return [" ".join(map(str, sales[:n]))], sales[n:]


seed, t, kind, n = A[:4]
print(t)
for _ in range(t):
    k = rng.choice([0, 2, 3]) if kind == 9 else kind
    ticket = (rng.randint(1, 10 ** 9), k, n)
    print(*ticket)
    print("\n".join(make_case(*ticket)[0]))
