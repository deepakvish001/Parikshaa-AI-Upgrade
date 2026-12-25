import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, rooms, kind = A[1], A[2], A[3]
print(n, rooms)


def good():
    return f"{rng.randint(1, rooms)}:{rng.choice([1, 5000, rng.randint(1, 5000)])}"


def bad():
    return rng.choice([f"0:10", f"{rooms + 1}:10", f"x:10", f"1:0", "1:5001", "1:-4", "1:12a", "1:", ":5", "15", "1:2:3",
                       "1;20", "", "1:99999999999", "99999999999:5", "0:0", "a:b"])


for _ in range(n):
    k = rng.randint(1, 4)
    p = {"clean": 0, "dirty": 60, "tail": 0}.get(kind, 20)
    items = [bad() if rng.randint(1, 100) <= p else good() for _ in range(k)]
    if kind == "tail" and rng.randint(1, 2) == 1:
        items.append(bad())
    s = ",".join(items)
    print(s if s else ",")
