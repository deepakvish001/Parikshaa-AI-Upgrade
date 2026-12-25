import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
def word(i):
    s = ""
    for _ in range(4):
        s += "abcdefghijklmnopqrstuvwxyz"[i % 26]
        i //= 26
    return s
lines = []
for i in range(n):
    t = "T%d" % rng.randint(1, 2)
    if kind == "small":
        names = [rng.choice(["ani", "an", "ta", "ita", "om"]) for _ in range(rng.randint(1, 3))]
    elif kind == "distinct":
        t = "T1"
        names = [word(i), "om", "lee"]
        rng.shuffle(names)
    elif kind == "same":
        t = "T9"
        names = ["asha", "ravi", "john"]
        rng.shuffle(names)
        if rng.random() < 0.5:
            names.append(rng.choice(names))
    else:
        names = [word(rng.randint(0, 7)) for _ in range(rng.randint(1, 5))]
    lines.append("%s %d %s" % (t, len(names), " ".join(names)))
print(n)
print("\n".join(lines))
