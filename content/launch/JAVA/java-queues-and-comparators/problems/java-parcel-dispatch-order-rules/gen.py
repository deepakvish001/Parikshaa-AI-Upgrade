import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
cities = ["agra", "agr", "bhuj", "kota", "pune", "surat", "puri", "goa"]
print(q)
ids = set()
for i in range(q):
    send = rng.randint(1, 100) <= 35
    if kind == "nosend":
        send = False
    if kind == "drain":
        send = i >= q // 2
    if kind == "often":
        send = rng.randint(1, 100) <= 55
    if send:
        print("send")
        continue
    x = rng.randint(1, 1000000000 if kind != "mix" else 4 * q)
    while x in ids:
        x = rng.randint(1, 1000000000)
    ids.add(x)
    city, pr, w = rng.choice(cities), rng.randint(1, 5), rng.randint(1, 100000)
    if kind in ("ties", "nosend"):
        city, pr, w = rng.choice(cities[:2]), rng.randint(1, 2), rng.choice([9, 10, 100])
    if kind == "weights":
        city, pr = "kota", 3
        w = rng.choice([rng.randint(1, 9), rng.randint(10, 100000)])
    print("add", x, city, pr, w)
