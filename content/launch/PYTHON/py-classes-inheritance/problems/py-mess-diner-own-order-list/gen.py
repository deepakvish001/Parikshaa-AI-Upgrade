import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[2]
q = A[1]
print(q)
made = 0
shows = 0
def name():
    if kind == "twins":
        return rng.choice(["a", "b"])
    return "".join(rng.choice("abcdef") for _ in range(rng.randint(1, 3 if q < 50 else 8)))
for j in range(q):
    if j == q - 1 and made:
        print("show", rng.randint(1, made))
        continue
    r = rng.random()
    if made == 0 or r < (0.45 if kind == "twins" else 0.25):
        made += 1
        t = rng.choice(["new", "plan", "past", "new"])
        if t == "new":
            print("new", name())
        elif t == "plan":
            print("plan", name(), rng.choice(["veg", "egg", "jain"]))
        else:
            k = rng.randint(0, 2 if q < 50 else 10)
            print("past", name(), k, *[rng.choice([10, 20]) for _ in range(k)])
        continue
    i = rng.randint(1, made)
    if r < (0.8 if kind == "eater" else 0.55):
        print("add", i, rng.choice([10, 20, 100, 1, rng.randint(1, 100)]))
    elif r < 0.65 or kind == "copies" and r < 0.75:
        made += 1
        print("copy", i)
    elif shows < 95 and r > 0.9:
        shows += 1
        print("show", i)
    else:
        other = made if i == made - 1 else rng.randint(1, made)
        print("same", i, other)
