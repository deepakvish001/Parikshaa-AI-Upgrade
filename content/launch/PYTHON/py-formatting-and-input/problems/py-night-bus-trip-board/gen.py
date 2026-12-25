import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
up = 0
for i in range(n):
    if kind == "blank" or (kind == "mix" and rng.randint(1, 5) == 1):
        print()
        continue
    night = 1 if kind == "night" else 0 if kind == "day" else rng.randint(0, 1)
    people = rng.randint(1, 7)
    if kind == "small" or kind == "mix":
        amount = rng.randint(-40, 40)
    elif kind == "fives":
        amount = rng.choice([-25, -15, -5, 5, 15, 25, 105])
    elif kind == "refund":
        amount = -rng.randint(1, 100000)
    elif kind == "rising":
        amount = -90000 + 2 * i
        people = rng.randint(1, 1000)
    elif kind == "falling":
        amount = 90000 - 2 * i
        people = rng.randint(1, 1000)
    else:
        amount = rng.randint(-100000, 100000)
        people = rng.randint(1, 1000)
    print(amount, people, night)
print("END")
