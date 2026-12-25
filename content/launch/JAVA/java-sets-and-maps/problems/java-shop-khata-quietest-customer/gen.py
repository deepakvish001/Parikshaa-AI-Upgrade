import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
def name(i):
    return "c%05d" % i
print(q)
if kind in ("lastask", "lastadd"):
    n = q // 2
    for i in range(n):
        print("add", name(i), 7)
    for t in range(q - n):
        x = name(n - 50 + t % 50)
        if t % 1000 == 999:
            print("quiet", 5)
        elif t % 1000 == 998:
            print("close")
        elif kind == "lastask":
            print("ask", x)
        else:
            print("add", x, rng.randint(1, 9))
elif kind == "rich":
    for i in range(q - 2):
        print("add", "ram", 1000000)
    print("ask ram")
    print("quiet 1")
else:
    m = {"few": 3, "large": 3000}.get(kind, 6)
    for _ in range(q):
        r = rng.randint(1, 100)
        x = name(rng.randrange(m))
        if r <= 40:
            print("add", x, rng.randint(1, 5 if kind == "few" else 1000000))
        elif r <= 55:
            print("ask", x)
        elif r <= (80 if kind == "has" else 68):
            print("has", x)
        elif r <= 90:
            print("quiet", rng.randint(1, 5))
        else:
            print("close")
