import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
rows, cities, customers, orders = [], [], [], []
def city():
    cities.append(f"c{len(cities) + 1}")
    rows.append(f"city {cities[-1]} {rng.randint(1, 9 if kind != 'near' else 3)}")
def customer():
    customers.append(f"p{len(customers) + 1}")
    rows.append(f"customer {customers[-1]}")
def order():
    orders.append(f"o{len(orders) + 1}")
    price = rng.choice([999, 1000, rng.randint(1, 100000), rng.randint(1, 2000)])
    if rng.random() < (0.3 if kind == "own" else 0.12):
        rows.append(f"counter {orders[-1]} {price}")
    else:
        rows.append(f"order {orders[-1]} {rng.choice(customers[-4:])} {price}")
city()
customer()
order()
while len(rows) < q - 1:
    x = rng.random()
    if x < 0.04 and len(cities) < 5:
        city()
    elif x < 0.09:
        customer()
    elif x < 0.2:
        order()
    elif x < 0.32:
        rows.append(f"rezone {rng.choice(cities)} {rng.randint(1, 9 if kind != 'near' else 3)}")
    elif x < 0.46:
        if rng.random() < (0.6 if kind == "own" else 0.25):
            rows.append(f"village {rng.choice(customers[-4:])} {rng.randint(1, 9 if kind != 'near' else 3)}")
        else:
            rows.append(f"home {rng.choice(customers[-4:])} {rng.choice(cities)}")
    elif x < 0.56:
        rows.append(f"ship {rng.choice(orders[-6:])}")
    else:
        rows.append(f"ask {rng.choice(orders[-6:])}")
rows.append(f"ask {orders[-1]}")
print(len(rows))
print("\n".join(rows))
