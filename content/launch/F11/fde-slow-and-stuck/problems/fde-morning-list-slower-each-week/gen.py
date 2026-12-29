import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
first = ["Asha", "Imran", "Lakshmi", "Joseph", "Zoya", "Hardeep", "Renée", "Kavita", "Tenzin", "Om"]
last = ["Rao", "D'Souza", "Khan", "Patel", "Gill", "Nair", "Bora", "Sahu"]
print(t)
for _ in range(t):
    most = 50 if kind == "full" else rng.randint(1, 5)
    size = n if kind == "full" else rng.randint(0, n)
    pool = rng.sample(range(1, 100001), {"family": 3, "exact": 2 * most, "full": n}.get(kind, max(1, n)))
    orders = []
    for i in range(size):
        who = pool[i % len(pool)] if kind in ("exact", "full") else rng.choice(pool)
        if kind in ("mix", "exact") and rng.random() < 0.15:
            who = None
        orders.append({"no": 5000 + i, "customer": who})
    customers = []
    for i in sorted(pool, key=lambda x: x * 7919 % 100003):
        if rng.random() < (0.55 if kind == "unknown" else 0.92):
            customers.append([i, rng.choice(first) + " " + rng.choice(last), str(rng.randint(7000000000, 9999999999))])
    print(json.dumps({"most": most, "orders": orders, "customers": customers}))
