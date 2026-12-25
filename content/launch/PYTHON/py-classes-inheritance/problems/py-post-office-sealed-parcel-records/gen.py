import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
total = adds = orders = 0
for _ in range(q):
    ops = ["ADD", "CMP", "SET", "MOVE", "FIRST", "ORDER"]
    t = rng.choice(ops + ["ADD", "ADD", "CMP"])
    if t == "ADD" and adds >= 300:
        t = "CMP"
    if t == "ORDER":
        orders += 1
        if orders > 50:
            t = "FIRST"
    if t in ("CMP", "SET", "MOVE") and total == 0:
        t = "ADD"
    if t == "ADD":
        adds += 1
        total += 1
        if kind == "same":
            print(t, rng.randint(1, 2), rng.randint(5, 6), rng.choice("ab"), rng.choice(["x", "y", "z"]))
        elif kind == "days":
            print(t, 7, rng.randint(1, 3), rng.choice("abcd") + rng.choice("abcd"), rng.choice(["x", "y"]))
        else:
            print(t, rng.randint(1, 1000), rng.randint(1, 100000), "".join(rng.choice("abcde") for _ in range(rng.randint(1, 6))), rng.choice(["glass", "books", "x"]))
    elif t == "CMP":
        print(t, rng.randint(1, total), rng.randint(1, total))
    elif t == "SET":
        print(t, rng.randint(1, total), rng.randint(1, 100000))
    elif t == "MOVE":
        print(t, rng.randint(1, total), rng.randint(1, 1000))
    else:
        print(t)
