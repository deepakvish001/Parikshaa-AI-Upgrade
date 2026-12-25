import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
names = ["asha", "bala", "charu", "dev", "esha", "farid"]
print(n, q)
for i in range(n):
    print(names[i % 6] + str(i // 6), rng.randint(-1000, 1000) if kind == "big" else rng.randint(-3, 9))
made = 0
for t in range(q):
    r = rng.randint(1, 100)
    if made == 0 or r <= {"collects": 80, "reads": 10}.get(kind, 40):
        k = 20 if kind == "big" else 0 if kind == "empty" else rng.randint(0, 3)
        lim = 1000 if kind == "big" else 5
        who = 1 if kind == "one" else rng.randint(1, n)
        print(" ".join(map(str, ["collect", who, k] + [lim if kind == "big" else rng.randint(-lim, lim) for _ in range(k)])))
        made += 1
    else:
        which = 1 if kind == "old" else rng.randint(1, made)
        if r % 2 or kind == "lends" and r % 5:
            print("lend", which, rng.randint(1, n))
        else:
            print("show", which)
