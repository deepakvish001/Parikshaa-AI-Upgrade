import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
codes = {"words": ["idli", "dosa", "vada", "poha"], "digits": ["12", "3", "100", "7", "1"], "mix": ["idli", "12", "3", "dosa", "007", "9"], "many": ["d%d" % i for i in range(50)] + [str(i * 7) for i in range(50)]}[kind]
print(q)
shows = 0
for _ in range(q):
    r = rng.random()
    if r < 0.5:
        print("put", rng.choice(codes), rng.randint(1, 1000))
    elif r < 0.7:
        print("remove", rng.choice(codes))
    elif r < 0.82 or (shows >= 200):
        print("top")
    else:
        shows += 1
        print("show")
