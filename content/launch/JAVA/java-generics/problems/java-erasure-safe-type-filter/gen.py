import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
words = ["ant", "kite", "ramayan", "moti", "zebra"]
print(q)
for _ in range(q):
    r = rng.randint(1, 100)
    share = {"adds": 75, "reads": 35, "books": 60, "mix": 55}[kind]
    if r <= share:
        k = rng.choice(["book", "comic"] if kind == "books" else ["book", "comic", "note", "num", "null"])
        if k in ("book", "comic"):
            print("add", k, rng.choice(words), rng.choice([1, 1000, rng.randint(1, 1000)]))
        elif k == "note":
            print("add note", rng.choice(words))
        elif k == "num":
            print("add num", rng.choice([0, -1000000000, 1000000000, rng.randint(-9, 9)]))
        else:
            print("add null")
    elif r % 2:
        print("all", rng.choice("BCWI"))
    else:
        print("get", rng.choice("BCWI"), rng.randint(1, max(1, q // 4)))
