import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
def name(i):
    return "a%05d" % i
print(q)
if kind in ("lastrenew", "lastprice", "lastdrop"):
    n = q // 2
    for i in range(n):
        print("post", name(i), rng.randint(1, 9))
    for t in range(q - n):
        x = name(n - 1 - t % 50)
        if t % 1000 == 999:
            print("top", 5)
        elif kind == "lastrenew":
            print("renew", x)
        elif kind == "lastprice":
            print("post", x, rng.randint(1, 9))
        else:
            print("drop" if (t // 50) % 2 == 0 else "post", x, *([] if (t // 50) % 2 == 0 else [7]))
else:
    m = {"few": 3, "large": 3000}.get(kind, 7)
    for _ in range(q):
        r = rng.randint(1, 100)
        x = name(rng.randrange(m))
        if r <= 40:
            print("post", x, rng.randint(1, 3 if kind == "few" else 100000))
        elif r <= 52:
            print("drop", x)
        elif r <= (75 if kind == "renew" else 64):
            print("renew", x)
        elif r <= 80:
            print("price", x)
        elif r <= 93:
            print("top", rng.randint(1, 5))
        else:
            print("record", rng.randint(1, 5))
