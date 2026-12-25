import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, pool, kind = A[1], A[2], A[3], A[4]
names = ["food" + chr(97 + i // 26) + chr(97 + i % 26) for i in range(pool)]
price = lambda: 0 if kind == "free" and rng.random() < 0.6 else rng.randint(0, 1000 if kind != "free" else 3)
print(n, q)
for name in names[:n]:
    print(name, price())
depth = 0
for i in range(q - 1):
    x = rng.random()
    if kind == "deep" and i < min(50, q // 2):
        x = 0.0 if i % 3 else 0.3
    if x < 0.14 and depth < 50:
        print("NEW")
        depth += 1
    elif x < 0.24:
        print("END")
        depth = max(0, depth - 1)
    elif x < 0.45:
        print("PUT", rng.choice(names), price())
    elif x < 0.57:
        print("OFF", rng.choice(names))
    elif x < 0.67:
        print("BASE", rng.choice(names), price())
    elif x < 0.9:
        print("GET", rng.choice(names))
    else:
        print("COUNT")
print(rng.choice(["COUNT", "GET " + rng.choice(names)]))
