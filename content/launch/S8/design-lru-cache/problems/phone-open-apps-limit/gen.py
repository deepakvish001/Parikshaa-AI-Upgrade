"""Args: seed mode [...].

rand cap q keys : random operations.
anti            : many open apps, then closes of apps that are not open (slow for list scans).
reopen          : the app looked at longest ago is opened again, then a new app overflows.
swipe           : the newest or second app is swiped away and previousApp is asked.
tiny            : a limit of one to three with a few apps.
"""
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

mode = A[1]
if mode == "reopen":
    cap, q = rng.randint(20, 300), 50000
    print(cap, q)
    order, new, lines = [], 0, []
    while new < cap:
        new += 1
        order.append(new)
        lines.append("O %d" % new)
    while len(lines) < q:
        old = order.pop(0)
        order.append(old)
        new += 1
        order.append(new)
        order.pop(0)
        lines += ["O %d" % old, "O %d" % new, "P"]
    print("\n".join(lines[:q]))
elif mode == "swipe":
    cap, q = 10**5, 50000
    print(cap, q)
    order, new, lines = [], 0, []
    while len(lines) < q:
        if len(order) < 6 or rng.random() < 0.3:
            new += 1
            order.append(new)
            lines.append("O %d" % new)
        else:
            app = order.pop(-rng.randint(1, 2))
            lines += ["C %d" % app, "P"]
            if rng.random() < 0.3:
                lines += ["C %d" % app, "P"]
    print("\n".join(lines[:q]))
elif mode == "tiny":
    cap, q = rng.randint(1, 3), 50000
    print(cap, q)
    for i in range(q):
        r = rng.random()
        if r < 0.5:
            print("O", rng.randint(1, cap + 2))
        elif r < 0.7:
            print("C", rng.randint(1, cap + 2))
        else:
            print("P")
elif mode == "anti":
    q = 50000
    print(25000, q)
    for i in range(25000):
        print("O", i + 1)
    for i in range(q - 25000):
        print("C", rng.randint(30000, 10**5))
else:
    cap, q, keys = A[2], A[3], A[4]
    print(cap, q)
    for i in range(q):
        r = rng.random()
        if r < 0.55:
            print("O", rng.randint(1, keys))
        elif r < 0.75:
            print("C", rng.randint(1, keys))
        else:
            print("P")
