import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
def word():
    if kind == "long":
        return "".join(rng.choice("ab") for _ in range(rng.randint(18, 20)))
    return "".join(rng.choice("abc") for _ in range(rng.randint(1, 3 if kind != "mix" else 8)))
print(q)
n = 0
saved = []
for t in range(q):
    pick = ["insert", "insert", "type", "type", "delete", "save", "load", "show"]
    if kind == "snap":
        pick = ["insert", "type", "type", "save", "load", "load", "delete", "show"]
    if kind == "long":
        pick = ["type", "type", "type", "show", "save", "load", "insert"]
    c = rng.choice(pick)
    if kind == "many" and t < q * 3 // 4:
        c = rng.choice(["insert"] * 8 + ["save"])
    if kind == "oneline":
        c = "insert" if t == 0 else rng.choice(["type"] * 8 + ["save", "show", "load"])
    if n == 0 and c in ("type", "delete", "show") and rng.random() < 0.8:
        c = "insert"
    if c == "save" and len(saved) >= 50:
        c = "show"
    bad = rng.random() < 0.05
    if c == "save":
        print("save")
        saved.append(n)
    elif c == "load":
        k = rng.randint(1, len(saved) + 1) if bad or not saved else rng.randint(1, len(saved))
        print("load", k)
        if k <= len(saved):
            n = saved[k - 1]
    elif c == "insert":
        i = n + 2 if bad else rng.randint(1, n + 1)
        print("insert", min(i, 3001), word())
        if i <= n + 1:
            n += 1
    else:
        i = n + 1 if bad or n == 0 else rng.randint(1, n)
        if c == "type":
            print("type", i, word())
        else:
            print(c, i)
            if c == "delete" and i <= n:
                n -= 1
