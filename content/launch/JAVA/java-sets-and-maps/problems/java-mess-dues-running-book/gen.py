import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
names = ["asha", "om", "jai"] if kind in ("tiny", "big") else ["asha", "om", "jai", "ravi", "meena", "a", "b"]
money = {"tiny": [1, 2], "big": [200, 400, 1000], "mix": [50, 100, 128, 150, 1000], "many": [1, 500, 1000]}[kind]
print(q)
for i in range(q):
    cmd = rng.choice(["eat", "eat", "pay", "pay", "due", "same"])
    if kind == "many":
        name = "".join("abcdefghij"[(i // 10 ** k) % 10] for k in range(5))
        print("eat", name, rng.choice(money))
        continue
    if cmd in ("eat", "pay"):
        print(cmd, rng.choice(names), rng.choice(money))
    elif cmd == "due":
        print(cmd, rng.choice(names))
    else:
        print(cmd, rng.choice(names), rng.choice(names))
