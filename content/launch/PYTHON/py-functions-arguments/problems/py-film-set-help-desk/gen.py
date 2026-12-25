import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
names = ["shoot_minutes", "meal_packets", "slate", "ran_late"]
def num():
    return rng.randint(0, 12 if kind == "small" else 1000)
def scene():
    s = "".join(rng.choice("0123456789AB") for _ in range(rng.randint(1, 8)))
    return "0" + s[:7] if kind == "zeros" else s
def hour():
    return rng.choice(["0", "8", "8.0", "8.5", "9", "24"]) if kind != "tie" else "8.5"
print(q)
for _ in range(q):
    n = rng.choice(names)
    if kind == "help" or rng.random() < (0.15 if kind != "calls" else 0):
        print("help", n)
    elif n == "shoot_minutes":
        print("call", n, scene(), num(), num())
    elif n == "meal_packets":
        a = rng.choice([0, 9, 10, 11]) if kind == "tie" else num()
        print("call", n, a, 0 if kind == "tie" else num())
    elif n == "slate":
        print("call", n, scene(), num())
    else:
        print("call", n, hour(), hour())
