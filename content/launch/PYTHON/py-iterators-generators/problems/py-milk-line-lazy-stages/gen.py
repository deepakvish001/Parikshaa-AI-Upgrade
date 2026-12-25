import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, s, m, kind = A[1], A[2], A[3], A[4]
small = n < 100
top = 9 if small else 1000
print(n, s, m)
if kind == "dense":
    print(*[rng.randint(1, 500) for _ in range(n)])
    lines = ["add %d" % rng.randint(0, 100) for _ in range(s - 1)] + ["over 0"]
else:
    print(*[rng.randint(0, top) for _ in range(n)])
    lines = []
    for i in range(s):
        pool = {"add": ["add", "add", "over", "add"], "every": ["every", "add", "every"], "first": ["first"]}.get(kind, ["add", "over", "every", "first"])
        name = rng.choice(pool)
        if name == "add":
            x = rng.randint(0, 5 if small else 50)
        elif name == "over":
            x = rng.randint(0, top if small else 300)
        elif name == "every":
            x = rng.randint(1, 3)
        else:
            x = rng.randint(0, 6) if small else 1000
        lines.append("%s %d" % (name, x))
print("\n".join(lines))
