import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

k, q, kind = A[1], A[2], A[3]
routes = [f"r{i}" for i in range(1, k + 1)]
print(k, q)
print(*routes)
free = [f"L{i}" for i in range(1, 31)]
used = []
def val():
    if kind == "zero":
        return rng.choice([0, 0, 0, 1])
    if kind == "big":
        return rng.choice([-100, 100, 100])
    return rng.randint(-3, 3)
for i in range(q - 1):
    p = rng.random()
    weight = {"churn": 0.6, "quiet": 0.1}.get(kind, 0.35)
    if p < weight:
        if free and rng.random() < 0.55:
            x = free.pop(0)
            how = rng.choice(["plain", "once", "drop", "join"] if kind != "plain" else ["plain"])
            if how == "drop":
                print("sub", x, how, rng.choice(used + [x] + free[:2]))
            elif how == "join" and free:
                print("sub", x, how, free.pop(0))
            else:
                print("sub", x, "plain" if how == "join" else how)
            used.append(x)
        elif used:
            print("unsub", rng.choice(used))
        else:
            print("get")
    elif p < weight + 0.15:
        print("get")
    elif p < weight + 0.25:
        print("all", val())
    else:
        r = rng.choice(routes + ["r99"])
        print(rng.choice(["add", "set"]), r, val())
print("get")
