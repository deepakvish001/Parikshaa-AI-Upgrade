import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, m, kind = A[1], A[2], A[3]
print(q)
names = ["peda", "barfi", "ladoo", "jalebi", "kaju", "rasgulla", "halwa", "soan"]
def price():
    k = kind if kind != "mix" else rng.choice(["half", "half", "small", "big", "whole"])
    if k == "half":
        return "%d.%02d5" % (rng.randint(0, 30), rng.randint(0, 99))
    if k == "small":
        return "0.%03d" % rng.randint(0, 20)
    if k == "big":
        return "%d.%03d" % (rng.randint(100000, 999999), rng.randint(0, 999))
    return str(rng.randint(0, 100))
for _ in range(q):
    items = []
    for _ in range(rng.randint(0 if kind == "mix" else 1, m)):
        qty = rng.randint(900, 1000) if kind == "big" else rng.choice([1, 1, 2, 3, 5])
        items.append('{"name":"%s","price":%s,"qty":%d}' % (rng.choice(names), price(), qty))
    print('{"tax":%d,"items":[%s]}' % (rng.choice([0, 5, 12, 18, 25, 40]), ",".join(items)))
