import random
import sys

# Args: seed q meds mode
#   small / big  random operations with small or large quantities
#   flip         begin and rollback in turn
#   nest         few medicines, many trials inside trials, often committed
#   chain        a very deep chain of trials, each with one edit, committed one by one
#   zero         quantities that are often 0, with strikes in between
#   restock      a full shelf struck and refilled inside trials that are cancelled

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, meds, mode = A[1], A[2], A[3]
top = 9 if mode == "small" else 10**9
print(q)
if mode == "nest":
    for i in range(q):
        r = rng.random()
        med = rng.randint(1, meds)
        if i == q - 1:
            print("stocked")
        elif r < 0.3:
            print("set", med, rng.randint(1, 10**9))
        elif r < 0.38:
            print("remove", med)
        elif r < 0.55:
            print("get", med)
        elif r < 0.73:
            print("begin")
        elif r < 0.88:
            print("commit")
        else:
            print("rollback")
    sys.exit()
if mode == "chain":
    n = (q - 4) // 3
    lines = ["begin"]
    for i in range(n):
        lines += ["begin", f"set {i + 1} {rng.randint(1, 10**9)}"]
    lines += ["commit"] * n + ["stocked", "rollback", "stocked"]
    print(*lines, sep="\n")
    print(*["stocked"] * (q - len(lines)), sep="\n")
    sys.exit()
if mode == "zero":
    for i in range(q):
        r = rng.random()
        med = rng.randint(1, meds)
        if i == q - 1:
            print("stocked")
        elif r < 0.3:
            print("set", med, rng.choice([0, 0, 1]))
        elif r < 0.42:
            print("remove", med)
        elif r < 0.6:
            print("get", med)
        elif r < 0.8:
            print("stocked")
        elif r < 0.87:
            print("begin")
        elif r < 0.94:
            print("rollback")
        else:
            print("commit")
    sys.exit()
if mode == "restock":
    lines = [f"set {m} {rng.randint(0, 9)}" for m in range(1, meds + 1)]
    while len(lines) < q:
        a = rng.randint(1, meds)
        lines += ["begin", f"remove {a}", f"remove {a}", f"set {a} 7", f"set {a} 8", "begin"]
        lines += [f"remove {rng.randint(1, meds)}" for _ in range(3)]
        lines += [f"set {rng.randint(meds + 1, 10**5)} 0", "stocked", "commit", "stocked", "rollback", "stocked", f"get {a}", "commit", "rollback"]
    print(*lines[:q], sep="\n")
    sys.exit()
for i in range(q):
    if mode == "flip":
        if i == q - 1:
            print("stocked")
        else:
            print("begin" if i % 2 == 0 else "rollback")
        continue
    r = rng.random()
    med = rng.randint(1, meds)
    if i == q - 1:
        print("stocked")
    elif r < 0.25:
        print("set", med, rng.randint(0, top))
    elif r < 0.35:
        print("remove", med)
    elif r < 0.55:
        print("get", med)
    elif r < 0.62:
        print("stocked")
    elif r < 0.78:
        print("begin")
    elif r < 0.89:
        print("rollback")
    else:
        print("commit")
