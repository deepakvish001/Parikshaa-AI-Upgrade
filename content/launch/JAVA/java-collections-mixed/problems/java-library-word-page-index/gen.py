import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
def word():
    return "".join(rng.choice("abcdefghij") for _ in range(8))
if kind == "big":
    adds = 5000
    for i in range(adds):
        print("add %d 10 %s" % (i + 1, " ".join(word() for _ in range(10))))
    for i in range(q - adds):
        print("prefix zz%s" % rng.choice("abcz"))
else:
    if q < 100:
        pool = ["a", "ab", "az", "azz", "b", "ba", "zz", "z"]
        maxid = 6
    else:
        pool = ["".join(rng.choice("abz") for _ in range(rng.randint(1, 6))) for _ in range(800)]
        maxid = q // 8
    left, both = 60000, 200
    for _ in range(q):
        r = rng.randint(1, 100)
        if r <= (45 if kind == "add" else 30) and left >= 4:
            k = rng.randint(1, 4)
            left -= k
            print("add %d %d %s" % (rng.randint(1, maxid), k, " ".join(rng.choice(pool) for _ in range(k))))
        elif r <= 55:
            print("remove %d" % rng.randint(1, maxid))
        elif r <= 70:
            print("find " + rng.choice(pool))
        elif r <= 90 or both == 0:
            s = rng.choice(pool)
            print("prefix " + s[:rng.randint(1, len(s))])
        else:
            both -= 1
            print("both %s %s" % (rng.choice(pool), rng.choice(pool)))
