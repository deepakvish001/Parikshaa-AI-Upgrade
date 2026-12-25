import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
print(n, q)
print(*[rng.randint(0, 12 if kind != "big" else 100) for _ in range(n)])
names = ["past", "live"]
made = subs = 0
def pair():
    op = rng.choice({"takes": ["take", "take", "map", "filter"], "deep": ["map", "take", "filter", "map"]}.get(kind, ["map", "filter", "take"]))
    if op == "take":
        a = rng.choice([0, 1, 1, 2, 3, n, n + 1]) if kind != "big" else rng.choice([50, 99, 100, 1000])
        if kind == "live":
            a = rng.randint(1, 4)
    elif op == "map":
        a = rng.randint(0, 5 if kind != "big" else 100)
    else:
        a = rng.choice([1, 1, 2, 3])
    return [op, a]
for i in range(q - 1):
    p = rng.random()
    if made < 30 and (p < 0.2 or (i < 3 and made < 3)):
        made += 1
        pool = ["live", "live"] + names if kind == "live" else names
        src = names[-1] if kind == "deep" else rng.choice(pool)
        row = []
        for _ in range(4 if kind == "deep" else rng.randint(1, 3)):
            row += pair()
        print("make", f"v{made}", src, *row)
        names.append(f"v{made}")
    elif subs < 40 and p < 0.5:
        subs += 1
        print("sub", f"s{subs}", rng.choice(names[-6:] + (["live"] if kind == "live" else ["past"])))
    elif p < 0.6 and subs:
        print("off", f"s{rng.randint(max(1, subs - 5), subs)}")
    elif p < (0.93 if kind != "over" else 0.85):
        print("ball", rng.randint(0, 12 if kind != "big" else 100))
    elif kind == "over" or p > 0.97:
        print("over")
    else:
        print("count")
print("count")
