import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
letters = "abcdefghijklmnopqrstuvwxyz"
only = {"ints": [1, 2, 3, 7], "chars": [5, 6], "words": [8, 9], "dal": [4], "hostel": [10, 11]}
print(q)
for _ in range(q):
    k = rng.choice(only.get(kind, list(range(1, 12))))
    big = kind != "mix" and kind != "all"
    v = 1000 if big else rng.choice([0, 1, 2, rng.randint(0, 1000)])
    s = "".join(rng.choice(letters) for _ in range(10 if big else rng.randint(1, 10)))
    if k in (5, 6):
        print(k, rng.choice("ABCDEFGHIJKLMNOPQRSTUVWXY"))
    elif k == 4:
        print(k, rng.randint(0, 499) * 2 + 1 if kind == "dal" else v)
    elif k == 8:
        print(k, s)
    elif k == 9:
        print(k, s, 100 if big else rng.randint(1, 100))
    elif k == 11:
        print(k, v, v)
    else:
        print(k, v)
