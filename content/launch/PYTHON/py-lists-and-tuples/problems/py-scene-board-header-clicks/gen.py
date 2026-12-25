import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
places = ["set", "lake", "roof"] if kind != "onevalue" else ["set"]
print(n, q)
numbers = rng.sample(range(1, 100001 if n > 50 else 100), n)
for num in numbers:
    cast, mins = rng.randint(1, 50), rng.randint(1, 500)
    place = rng.choice(places)
    if kind in ("ties", "cycle", "same", "upfirst"):
        cast, mins = rng.randint(1, 3), rng.randint(1, 3)
    elif kind == "onevalue":
        cast, mins = 7, 7
    elif kind == "distinct":
        place = "".join(rng.choice("abcdefgh") for _ in range(8))
    print(num, place, cast, mins)
cols = ["place", "cast", "minutes"]
for i in range(q):
    col, way = rng.choice(cols), rng.choice(["up", "down"])
    if kind == "cycle":
        col, way = cols[i % 3], "up" if i % 2 else "down"
    elif kind == "same":
        col = "cast"
    elif kind == "upfirst":
        col, way = ("minutes", "up") if i == 0 else (rng.choice(cols[:2]), way)
    print(col, way)
