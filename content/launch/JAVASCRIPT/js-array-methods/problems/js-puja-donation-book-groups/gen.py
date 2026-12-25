import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
q = {"tiny": rng.randint(0, 8), "nums": rng.randint(2, 9), "names": rng.randint(2, 9), "same": 7, "big": 50000, "distinct": 50000, "few": 50000}[kind]
print(q)
for i in range(q):
    if kind == "nums":
        label = rng.choice(["1", "2", "10", "30", "07", "a"])
    elif kind == "names":
        label = rng.choice(["__proto__", "constructor", "toString", "valueOf", "b", "B"])
    elif kind == "same":
        label = "lane"
    elif kind == "distinct":
        label = str(q - i) if i % 2 else "f%d" % i
    elif kind == "few":
        label = rng.choice(["__proto__", "9", "constructor", "5", "z"])
    elif kind == "big":
        label = rng.choice("abXY_") + str(rng.randint(0, 3000))
    else:
        label = rng.choice(["a", "b", "c", "5", "3", "__proto__"])
    print(label, rng.randint(1, 10**6 if kind in ("big", "distinct", "few") else 9))
