# Modes (after the seed): anti, big n, large n names depth, small n names depth,
# prefix (names like a/aa), resave (same bills replaced), empty (folders emptied),
# movebig (one huge folder moved many times).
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
elif mode == "prefix":
    # names that are string prefixes of one another: /a is not an ancestor of /aa
    words = ["a", "aa", "aaa"]
    q = 4000
    print(q)
    for i in range(q):
        r = rng.random()
        a = "/" + "/".join(rng.choice(words) for _ in range(rng.randint(1, 2)))
        b = "/" + "/".join(rng.choice(words) for _ in range(rng.randint(1, 3)))
        if r < 0.3:
            print("S", a + "/" + rng.choice(words), rng.randint(1, 1000))
        elif r < 0.75:
            print("M", a, b)
        else:
            print("T", b)
elif mode == "resave":
    # the same few bills are saved again and again
    q = 20000
    paths = ["/r/s/b1", "/r/s/b2", "/r/t/b3", "/r/b4", "/u/b5"]
    asks = paths + ["/", "/r", "/r/s", "/r/t", "/u"]
    print(q)
    for i in range(q):
        if i % 2:
            print("T", rng.choice(asks))
        else:
            print("S", rng.choice(paths), rng.randint(1, 10**6))
elif mode == "empty":
    # folders lose everything they hold and must still be folders
    q = 12000
    print(q)
    for i in range(q // 12):
        amount = rng.randint(1, 1000)
        x, y = f"/x{i}", f"/y{i}"
        print("S", x + "/in/bill", amount)
        print("S", y + "/keep", 1)
        print("M", x + "/in/bill", y + "/bill")
        print("T", x)
        print("S", x, 5)
        print("S", x + "/in", 5)
        print("M", y + "/bill", x + "/in")
        print("M", y + "/bill", x + "/in/bill")
        print("M", x + "/in", y + "/in")
        print("S", x, 7)
        print("T", y)
        print("M", y, x + "/back")
elif mode == "movebig":
    # one folder with very many bills is moved again and again
    q = 20000
    bills = 8000
    print(q)
    for i in range(bills):
        print("S", f"/p/big/b{i}", rng.randint(1, 1000))
    print("S", "/q/seed", 1)
    at = "p"
    for i in range(q - bills - 1):
        if i % 4 == 3:
            print("T", "/" + at)
        else:
            to = "q" if at == "p" else "p"
            print("M", f"/{at}/big", f"/{to}/big")
            at = to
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
