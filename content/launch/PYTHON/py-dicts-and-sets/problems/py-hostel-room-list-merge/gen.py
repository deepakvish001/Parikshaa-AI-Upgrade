import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
NAMES = ["asha","bilal","chetan","divya","esha","farhan","gita","harsh","isha","jatin","kiran","lata","manoj","neha","om","pooja","rahul","sana","tarun","uma"]
def pool(k):
    return [NAMES[i % 20] + ("" if i < 20 else chr(97 + i // 20 % 26) + (chr(97 + i // 520) if i >= 520 else "")) for i in range(k)]
names = pool(n + m + 2)
rng.shuffle(names)
old = names[:n]
rooms = {"crowd": 2, "wide": 500}.get(kind, max(2, (n + m) // 3))
rooms = min(rooms, 500)
if kind == "new":
    pick = names[n:n + m]
elif kind in ("same", "leave"):
    pick = old[:m] + names[n:n + max(0, m - n)]
else:
    pick = rng.sample(names, m)
rng.shuffle(pick)
print(n, len(pick))
for x in old:
    print(x, rng.randint(1, rooms))
for x in pick:
    zero = kind == "leave" or (kind != "new" and kind != "same" and rng.random() < 0.3)
    print(x, 0 if zero else rng.randint(1, rooms))
