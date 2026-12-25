import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
if kind == "tall":
    print(q)
    k = (q - 4) // 2
    a, b = rng.choice([("az", "b"), ("az", "c"), ("ay", "b")])
    for i in range(k):
        print("vote", b)
        print("vote", a)
    print("top")
    print("drop", k)
    print("top")
    print("votes", a)
    for i in range(q - 4 - 2 * k):
        print("top")
else:
    names = {"two": ["az", "b"], "few": ["dal", "roti", "kheer", "poha", "idli"], "tied": ["az", "b", "c", "bb", "aaa"]}.get(kind)
    if kind == "wide":
        names = ["".join(rng.choice("abcdefgh") for _ in range(3)) for _ in range(300)]
    print(q)
    for i in range(q):
        cmd = rng.choice(["vote", "vote", "vote", "votes", "top", "drop"]) if kind != "wide" or i % 100 == 99 else rng.choice(["vote"] * 8 + ["top", "votes"])
        if cmd in ("vote", "votes"):
            print(cmd, rng.choice(names))
        elif cmd == "top":
            print(cmd)
        else:
            print(cmd, rng.randint(1, 4) if kind != "wide" else rng.randint(2, 6))
