import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
print(n)
trains = ["12951", "12002", "00417", "22691"]
if kind == "many":
    trains = [f"{i:05d}" for i in range(10000, 10000 + n)]
clock = 0
for i in range(n):
    clock = min(1439, clock + (0 if kind == "same" else rng.randint(0, 1 if n > 100 else 60)))
    t = f"{clock // 60:02d}:{clock % 60:02d}"
    tr = rng.choice(trains)
    ev = rng.choice(["ARR", "DEP"])
    d = str(1000000 if kind == "big" else rng.choice([0, 0, 1, 7, 45]))
    pick = rng.randint(1, 16)
    if kind in ("good", "same", "big", "many"):
        print(t, tr, ev, d)
    elif kind == "order":
        m = rng.randint(0, 1439)
        t = f"{m // 60:02d}:{m % 60:02d}"
        print(t, tr, ev, d if pick > 4 else "late")
    elif pick == 1 and i < n - 1:
        print("")
    elif pick == 2:
        print(t, tr, ev)
    elif pick == 3:
        print(rng.choice(["24:00", "10:60", "9:15", "23-59", "ab:cd", "99:99", "12:345"]), tr, ev, d)
    elif pick == 4:
        print(t, rng.choice(["1295", "129511", "12a51", "-1295"]), ev, d)
    elif pick == 5:
        print(t, tr, rng.choice(["arr", "ARRIVE", "STOP"]), d)
    elif pick == 6:
        print(t, tr, ev, rng.choice(["-3", "+4", "2.5", "late", "1_0"]))
    elif pick == 7:
        print("23:59", tr, ev, rng.choice([d, "x"]))
    else:
        print(t, tr, ev, d)
