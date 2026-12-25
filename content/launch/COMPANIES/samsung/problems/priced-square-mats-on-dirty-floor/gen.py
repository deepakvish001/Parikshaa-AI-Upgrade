import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
price = [rng.randint(1, 20), rng.randint(1, 60), rng.randint(1, 120)]
dirty, pillar = 50, 10
if kind == "allx":
    dirty, pillar = 100, 0
elif kind == "full":
    dirty, pillar = 100, 0
    price = [10, 35, 75]
elif kind == "sparse":
    dirty, pillar = 20, 5
elif kind == "pillars":
    dirty, pillar = 45, 35
elif kind == "unsold":
    price[rng.randrange(3)] = 0
elif kind == "only":
    price = [0, 0, 0]
    price[rng.randrange(3)] = rng.randint(1, 50)
elif kind == "big":
    dirty, pillar = 70, 0
    price = [30, 40, 50]
elif kind == "huge":
    dirty, pillar = 90, 0
    price = [999999, 1000000, 1000000]
print(n)
print(*price)
for i in range(n):
    row = ""
    for j in range(n):
        x = rng.randrange(100)
        row += "#" if x < pillar else ("x" if x < pillar + dirty else ".")
    print(row)
