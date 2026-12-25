import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

h, q, c, kind = A[1], A[2], A[3], A[4]
towns = ["c" + chr(97 + i // 26) + chr(97 + i % 26) for i in range(c)]
pool = ["ab", "cd", "ef", "gh", "ij"]
if kind == "heavy":
    third = (q - 1) // 3
    print(h, q)
    for i in range(third):
        print("J", rng.choice(towns), rng.choice(pool))
        print("B", towns[0] if c == 1 else rng.choice(towns), 10**9)
        print("T")
    for i in range(q - 3 * third):
        print("T")
else:
    print(h, q)
    boarded = 0
    size = {}
    for i in range(q - 1):
        x = rng.random()
        city = rng.choice(towns)
        join_share = 0.6 if kind == "long" else 0.3
        if x < join_share:
            print("J", city, rng.choice(pool))
        elif x < join_share + 0.08:
            print("U", city, rng.choice(pool))
        elif x < join_share + 0.25:
            k = 1 if kind == "ties" else rng.choice([1, 2, 3, 10**9])
            if kind == "long":
                k = 1
            print("B", city, k)
        elif x < join_share + 0.25 + (0.12 if kind == "merge" else 0.04):
            other = city if rng.random() < 0.25 else rng.choice(towns)
            print("M", city, other)
        else:
            y = rng.choice(["Q " + city, "L", "T", "W"])
            print(y)
    print(rng.choice(["W", "T", "L"]))
