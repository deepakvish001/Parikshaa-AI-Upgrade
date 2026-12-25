import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
NAMES = ["asha","bilal","chetan","divya","esha","farhan","gita","harsh","isha","jatin","kiran","lata","manoj","neha","om","pooja","rahul","sana","tarun","uma"]
def pool(k):
    return [NAMES[i % 20] + ("" if i < 20 else chr(97 + i // 20 % 26) + (chr(97 + i // 520) if i >= 520 else "")) for i in range(k)]
k = {"one": 1, "two": 2, "wide": 40}.get(kind, 5)
names = pool(k)
rng.shuffle(names)
print(q)
shows = 0
weights = {"drop": [3, 5, 1], "last": [3, 1, 6], "set": [8, 1, 1]}.get(kind, [5, 2, 3])
for i in range(q):
    due = i == q - 1 or (q <= 40 and rng.random() < 0.25) or (q > 40 and i % (q // 60 + 1) == 0)
    if due and (shows < 99 or i == q - 1):
        shows += 1
        print("show")
        continue
    op = rng.choices(["set", "drop", "last"], weights)[0]
    name = rng.choice(names)
    if op == "set":
        print(op, name, rng.choice([0, 1000]) if kind == "edge" else rng.randint(0, 1000))
    else:
        print(op, name)
