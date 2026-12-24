import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, hi = A[1], A[2]
letters = "ab"
s = "".join(rng.choice(letters) for _ in range(rng.randint(1, hi)))
if kind == "big":
    s = "".join(rng.choice("abcdefgh") for _ in range(hi - 1))
t = list(s)
pick = rng.choice(["same", "change", "add", "remove", "two", "other"])
i = rng.randrange(len(t))
if pick == "change":
    t[i] = "c"
elif pick == "add":
    t.insert(rng.randint(0, len(t)), rng.choice(letters))
elif pick == "remove" and len(t) > 1:
    del t[i]
elif pick == "two":
    t[i] = "c"
    t.append("c")
elif pick == "other" and kind != "big":
    t = [rng.choice(letters) for _ in range(rng.randint(1, hi))]
print(s)
print("".join(t))
