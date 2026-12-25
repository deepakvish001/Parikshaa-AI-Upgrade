import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[3]
n, top = A[1], A[2]
meals = ["tea", "lunch", "dinner", "snack", "brunch", "curd"]
keys = ["name", "room", "phone", "due", "fine", "note", "meals", "paid"]
def word():
    return "".join(rng.choice("abcde") for _ in range(rng.randint(1, 5)))
def amt():
    if kind == "zero":
        return 0
    if kind == "small":
        return rng.choice([0, 1, 5, 9, 100, 105, 110])
    return rng.choice([0, rng.randint(1, 99), rng.randint(1, 1000000), 100, 5])
if kind == "hideall":
    hid = rng.sample(keys, rng.randint(5, 8))
elif kind == "root":
    hid = [rng.choice(["students", "total"])]
else:
    hid = rng.sample(keys, rng.randint(0, 2))
print(len(hid), *hid)
print(n, amt())
for _ in range(n):
    m = top if kind == "full" else rng.randint(0, top)
    p = top if kind == "full" else rng.randint(0, top)
    print(word(), rng.randint(0, 99), str(rng.randint(10000, 99999)), amt(), amt(),
          rng.choice(["-", word()]), m, *[rng.choice(meals) for _ in range(m)], p, *[amt() for _ in range(p)])
