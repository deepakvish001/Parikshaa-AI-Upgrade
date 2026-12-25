import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

mode = A[1]
# Args: seed mode [space q keys big]. "anti": many small items stored, then look-ups.
# "bulk": thousands of small items, then one huge item removes them all.
# "resave": stored items saved again with a new size.
# "touch": a full memory where look-ups and saves change which item is oldest.
# "full": every item has the same size and the total often equals the space exactly.
if mode == "bulk":
    space = 9000
    ops = []
    item = 0
    while len(ops) < 40000:
        for _ in range(space):
            item = item % 100000 + 1
            ops.append("S %d %d 1" % (item, rng.randint(1, 10**5)))
        item = item % 100000 + 1
        ops.append("S %d %d %d" % (item, rng.randint(1, 10**5), space - rng.randint(0, 3)))
        ops.append("L %d" % item)
    print(space, 40000)
    print("\n".join(ops[:40000]))
elif mode == "resave":
    print(1000, 40000)
    for i in range(40000):
        k = rng.randint(1, 30)
        if rng.random() < 0.75:
            print("S", k, rng.randint(1, 10**5), rng.randint(1, 80))
        else:
            print("L", k)
elif mode == "touch":
    print(5000, 40000)
    for i in range(5000):
        print("S", i + 1, rng.randint(1, 10**5), 1)
    new = 5000
    for i in range(35000):
        r = rng.random()
        if r < 0.4:
            print("L", rng.randint(1, new))
        elif r < 0.6:
            print("S", rng.randint(max(1, new - 6000), new), rng.randint(1, 10**5), 1)
        else:
            new += 1
            print("S", new, rng.randint(1, 10**5), 1)
elif mode == "full":
    print(10**9, 40000)
    for i in range(40000):
        k = rng.randint(1, 13)
        if rng.random() < 0.65:
            print("S", k, rng.randint(1, 10**5), 10**8)
        else:
            print("L", k)
elif mode == "anti":
    q = 40000
    print(10**9, q)
    for i in range(20000):
        print("S", i + 1, rng.randint(1, 10**5), 1)
    for i in range(q - 20000):
        print("L", rng.randint(30000, 10**5))
else:
    space, q, keys, big = A[2], A[3], A[4], A[5]
    print(space, q)
    for i in range(q):
        if rng.random() < 0.55:
            print("S", rng.randint(1, keys), rng.randint(1, 10**5), rng.randint(1, min(big, space)))
        else:
            print("L", rng.randint(1, keys))
