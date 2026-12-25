import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t = max(1, A[1])
kind = A[2]
words = ["name", "roll", "marks", "house", "fees", "bus", "age", "club", "rank", "city", "mess", "lab", "sport", "note", "mother", "grade", "hostel", "phone", "shift", "block"]
items = ["null", "nan", "inf", "undef", "fn"]


def num():
    if rng.random() < 0.3:
        return str(rng.randint(-100, 100)) + ".5"
    return str(rng.choice([0, rng.randint(-1000000, 1000000), rng.randint(-9, 9)]))


print(t)
for c in range(t):
    k = rng.randint(0, 6)
    if kind == "big":
        k = rng.randint(15, 20)
    print(k)
    for key in rng.sample(words, k):
        types = ["num", "str", "bool", "null", "nan", "inf", "undef", "fn", "list"]
        if kind == "lost":
            types = ["null", "nan", "inf", "undef", "fn"]
        elif kind == "lists" or kind == "big":
            types = types + ["list"] * 6
        ty = rng.choice(types)
        if ty == "num":
            print(key, ty, num())
        elif ty == "str":
            print(key, ty, rng.choice(["asha", "null", "NaN", 'a"b', "x\\y", "7", "undefined", "Ravi-K"]))
        elif ty == "bool":
            print(key, ty, rng.choice(["true", "false"]))
        elif ty == "list":
            m = rng.randint(0, 10 if kind in ("big", "lists") else 4)
            vals = [rng.choice(items) if rng.random() < 0.6 else num() for _ in range(m)]
            print(key, ty, m, *vals)
        else:
            print(key, ty)
