import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
names = [f"stop{i}" for i in range(1, n + 1)]
print(n, m)
for name in names:
    print(name, 10000 if kind == "big" else rng.randint(1, 50))
seatwords = ["1", "2", "5", "0", "-3", "+2", "007", "two", "1.5", "3a", "-0", "x"]
for i in range(m):
    name = rng.choice(names)
    pick = rng.randint(1, 10)
    if kind == "big":
        print(name, 10 ** 12 + i)
    elif kind == "good":
        print(name, rng.randint(1, 9))
    elif kind == "words":
        print(name, rng.choice(seatwords))
    elif kind == "lost":
        print(rng.choice(["stop0", "Stop1", "goa", "stop1x"]), rng.choice(seatwords))
    elif pick == 1 and i < m - 1:
        print("")
    elif pick == 2:
        print(name)
    elif pick == 3:
        print(name, rng.choice(seatwords), rng.choice(seatwords))
    elif pick == 4:
        print(rng.choice(["goa", "STOP1"]), rng.choice(seatwords))
    else:
        print(name + " " * rng.randint(1, 3) + rng.choice(seatwords))
