import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, m, kind = A[1], A[2], A[3]
marks = ["", "-", "?", "NA"]
print(t)
for _ in range(t):
    n = m if kind == "full" else rng.randint(1, m)
    print(n)
    print("route,tickets,fare")
    one = rng.choice(marks)
    for _ in range(n):
        route = "%03d" % (rng.randint(1, 99) if kind == "zeros" else rng.randint(100, 999) if kind == "plain" else rng.randint(1, 999))
        tickets = rng.choice([0, 500]) if kind == "ends" else rng.randint(0, 500)
        p = rng.choice([0, 0, 99999]) if kind == "ends" else rng.randint(0, 99999)
        fare = "%d.%02d" % (p // 100, p % 100)
        if kind == "nothing":
            fare = rng.choice(marks)
        elif kind == "onemark" and rng.randint(1, 3) == 1:
            fare = one
        elif kind != "plain" and rng.randint(1, 4) == 1:
            fare = rng.choice(marks)
        print("%s,%d,%s" % (route, tickets, fare))
