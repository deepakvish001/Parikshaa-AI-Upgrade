import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

mode = A[1]
if mode == "anti":
    q = 20000
    print(q)
    for i in range(q // 2):
        print("S", f"/a/b{i}", rng.randint(1, 1000))
    for i in range(q // 2):
        print("T", "/a")
elif mode == "big":
    q = A[2]
    print(q)
    for i in range(q):
        if i % 100 == 99:
            print("T", "/")
        else:
            print("S", f"/y/m{i % 7}/b{i}", 1000000)
else:
    q, names, depth = A[2], A[3], A[4]
    words = ["a", "b", "c", "d", "e", "f", "g", "h"][:names]

    def path():
        return "/" + "/".join(rng.choice(words) for _ in range(rng.randint(1, depth)))

    print(q)
    for i in range(q):
        r = rng.random()
        if r < 0.4:
            print("S", path(), rng.randint(1, 1000))
        elif r < 0.7:
            print("T", path() if rng.random() < 0.8 else "/")
        else:
            print("M", path(), path())
