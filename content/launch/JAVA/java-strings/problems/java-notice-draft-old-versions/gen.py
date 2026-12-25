import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
alpha = "abAB" if kind != "wide" else "abcdefgXYZ"


def word(n):
    return "".join(rng.choice(alpha) for _ in range(n))


print(word(10 if kind == "long" else rng.randint(1, 6)))
print(q)
made = 0
length = 0
for i in range(q):
    r = rng.randint(1, 10)
    if (kind == "shows" and r <= 6) or r <= 2:
        print("show", rng.randint(0, made))
        continue
    made += 1
    if kind == "case":
        print(rng.choice(["up", "low"]), "-", "-")
    elif kind == "swap":
        print("swap", rng.choice(alpha), rng.choice(alpha))
    else:
        op = rng.choice(["up", "low", "add", "swap"])
        if op == "add" and length < 40:
            length += 1
            print("add", word(10 if kind == "long" else rng.randint(1, 3)), "-")
        elif op == "swap":
            print("swap", rng.choice(alpha), rng.choice(alpha))
        else:
            print(rng.choice(["up", "low"]), "-", "-")
