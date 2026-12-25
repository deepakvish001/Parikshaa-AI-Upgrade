import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
print(n, q)
top = 100000 if kind in ("huge", "poll") else 5
for i in range(q):
    b = rng.randint(1, 1 if kind == "one" else n)
    if kind == "poll":
        if i < 200:
            if i % 2:
                print("h", i, top)
            else:
                print("e", i + 1, "a")
        else:
            print("t")
        continue
    if kind == "huge":
        print(("e 1 a" if i == 0 else "h 1 100000") if i < q - 2 else ("t" if i == q - 2 else "s 1"))
        continue
    r = rng.randint(1, 100)
    if i == q - 1:
        print("t")
    elif r <= 40:
        print("e", b, rng.choice("baxdc"))
    elif r <= 70:
        print("h", b, rng.randint(1, top))
    elif r <= 85:
        print("s", b)
    else:
        print("t")
