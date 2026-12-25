import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])
# Args: q ids mode (after the seed). mode "small"/"big" random operations; "fill" many
# members, then many bonuses; "rejoin" a few members join, leave and join again;
# "late" huge bonuses first, members join after them; "zero" members with 0 points
# and no bonus for long stretches; "tall" one old member passes the int limit.

q, ids, mode = A[1], A[2], A[3]
top = 9 if mode in ("small", "fill") else 10**9
print(q)
for i in range(q):
    r = rng.random()
    if mode == "fill":
        if i < q // 2:
            print("join", i + 1, rng.randint(0, top))
        elif i == q - 1:
            print("get", 1)
        else:
            print("bonus", rng.randint(1, top))
        continue
    if mode == "rejoin":
        who = rng.randint(1, ids)
        kind = ["join", "bonus", "join", "get", "leave", "get"][rng.randrange(6)]
        if i == q - 1:
            kind = "get"
        if kind == "join":
            print("join", who, rng.randint(0, 100))
        elif kind == "bonus":
            print("bonus", rng.randint(1, 100))
        else:
            print(kind, who)
        continue
    if mode == "late":
        if i < q // 3:
            print("bonus", rng.randint(9 * 10**8, 10**9))
        elif i % 3 == 0:
            print("join", i % ids + 1, rng.randint(0, 9))
        elif i % 3 == 1:
            print("get", (i - 1) % ids + 1)
        else:
            print("bonus", rng.randint(1, 9))
        continue
    if mode == "zero":
        who = rng.randint(1, ids)
        if i % 500 == 499:
            print("bonus", 1)
        elif r < 0.3:
            print("join", who, 0)
        elif r < 0.85 or i == q - 1:
            print("get", who)
        else:
            print("leave", who)
        continue
    if mode == "tall":
        if i == 0:
            print("join", 1, 10**9)
        elif i % 4 == 0:
            print("get", 1)
        elif i % 4 == 2:
            print("join", rng.randint(2, ids), rng.randint(0, 10**9))
        elif i % 4 == 3:
            print("get", rng.randint(2, ids))
        else:
            print("bonus", rng.randint(9 * 10**8, 10**9))
        continue
    who = rng.randint(1, ids)
    if i == q - 1:
        print("get", who)
    elif r < 0.35:
        print("join", who, rng.randint(0, top))
    elif r < 0.55:
        print("bonus", rng.randint(1, top))
    elif r < 0.85:
        print("get", who)
    else:
        print("leave", who)
