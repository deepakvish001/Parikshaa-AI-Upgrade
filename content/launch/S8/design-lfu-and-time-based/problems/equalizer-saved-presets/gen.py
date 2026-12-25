import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

mode = A[1]
# Args: seed mode [n q]. "anti": many moves, one save, many questions (replaying is too slow).
# "history": one slider moved before every save, questions about all presets.
# "copy": 100000 sliders and thousands of saves (copying all sliders is too slow).
# "overwrite": a few sliders moved many times between saves (only the last move counts).
# "untouched": many saves, then questions about sliders first moved later or never.
if mode == "history":
    print(1, 50000)
    for i in range(16000):
        print("M", 1, rng.randint(0, 10**6))
        print("S")
    for i in range(18000):
        print("L", rng.randint(0, 15999), 1)
elif mode == "copy":
    print(100000, 50000)
    for i in range(20000):
        print("M", rng.randint(1, 100000), rng.randint(0, 10**6))
        print("S")
    for i in range(10000):
        print("L", rng.randint(0, 19999), rng.randint(1, 100000))
elif mode == "overwrite":
    print(5, 40000)
    saved = 0
    for i in range(40000):
        if i % 20 == 10:
            print("S")
            saved += 1
        elif i % 20 > 14 and saved:
            print("L", saved - 1 - rng.randint(0, min(3, saved - 1)), rng.randint(1, 5))
        else:
            print("M", rng.randint(1, 5), rng.randint(0, 10**6))
elif mode == "untouched":
    print(100000, 40000)
    for i in range(10000):
        print("S")
    for i in range(10000):
        print("M", i + 1, rng.randint(1, 10**6))
    print("S")
    for i in range(19999):
        print("L", rng.choice((0, 9999, 10000)), rng.choice((rng.randint(1, 10000), rng.randint(10001, 100000))))
elif mode == "anti":
    q = 40000
    print(100000, q)
    for i in range(19999):
        print("M", i + 1, 5)
    print("S")
    for i in range(q - 20000):
        print("L", 0, 100000)
else:
    n, q = A[2], A[3]
    print(n, q)
    saved = 0
    for i in range(q):
        r = rng.random()
        if r < 0.45:
            print("M", rng.randint(1, n), rng.randint(0, 99))
        elif r < 0.65 or saved == 0:
            print("S")
            saved += 1
        else:
            print("L", rng.randint(0, saved - 1), rng.randint(1, n))
