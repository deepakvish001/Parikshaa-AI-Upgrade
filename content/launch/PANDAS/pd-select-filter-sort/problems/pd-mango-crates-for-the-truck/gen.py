import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, m, kind = A[1], A[2], A[3]
fruits = ["mango", "guava", "papaya", "banana", "litchi", "chiku", "jamun", "amla"]
fields = ["north", "south", "east", "west", "pond", "well", "road", "hill"]
print(t)
for _ in range(t):
    n = m if kind == "big" else rng.randint(1, m)
    low = rng.randint(0, 99)
    high = rng.randint(low + 1, 100)
    if kind in ("edges", "big"):
        low = rng.randint(10, 30)
        high = low + rng.randint(1, 3)
    print(n, low, high)
    wanted = rng.sample(fruits, rng.randint(1, 6))
    sprayed = [] if kind == "nospray" else rng.sample(fields, rng.randint(1, 6 if kind == "spray" else 3))
    print(len(wanted), *wanted)
    print(len(sprayed), *sprayed)
    ids = rng.sample(range(1, 1000001), n)
    for i in range(n):
        kg = rng.randint(0, 100)
        if kind in ("edges", "big", "spray"):
            kg = max(0, min(100, rng.choice([low - 1, low, high - 1, high])))
        print(ids[i], rng.choice(fruits[:4] if kind == "edges" else fruits), rng.choice(fields), kg)
