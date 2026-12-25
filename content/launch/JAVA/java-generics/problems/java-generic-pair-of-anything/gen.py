import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
pool = ["chaat", "toys", "a", "abcdefghij", "kulfi"]
nums = {"small": [1, 2], "big": [500, -500, 1000000, -1000000], "same": [900]}.get(kind, [0, 5, 127, 128, -129, 4000])
if kind == "same":
    pool = ["toys"]
print(n, q)
for _ in range(n):
    print(rng.choice(pool), rng.choice(nums))
for _ in range(q):
    cmd = rng.choice(["same", "same", "set", "show"] if kind in ("big", "same", "small") else ["show", "flip", "same", "mix", "tag", "set"])
    i = rng.randint(1, n)
    if cmd in ("show", "flip"):
        print(cmd, i)
    elif cmd in ("same", "mix"):
        print(cmd, i, rng.randint(1, n))
    elif cmd == "tag":
        print(cmd, i, rng.choice(["day", "night", "shut"]))
    else:
        print(cmd, i, rng.choice(nums))
