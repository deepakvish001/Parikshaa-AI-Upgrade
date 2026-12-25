import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
names = {"twins": ["chaat"], "mix": ["chaat", "kulfi", "games"], "copy": ["a", "b", "c", "d"], "many": ["s" + a + b for a in "abcdefgh" for b in "abcdefgh"]}[kind]
print(q)
made = 0
for _ in range(q):
    r = rng.random()
    if made == 0 or r < (0.4 if kind == "many" else 0.15):
        made += 1
        print("new", rng.choice(names))
        continue
    i = rng.randint(1, made)
    if r < (0.55 if kind in ("copy",) else 0.45) and kind != "twins":
        if rng.random() < (0.8 if kind == "copy" else 0.3):
            made += 1
            print("copy", i)
        else:
            print("rename", i, rng.choice(names))
    elif r < 0.8:
        print("give", i, rng.randint(1, 1000))
    else:
        print("ask", i)
