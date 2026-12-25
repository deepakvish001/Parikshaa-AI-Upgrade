import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
NAMES = ["asha","bilal","chetan","divya","esha","farhan","gita","harsh","isha","jatin","kiran","lata","manoj","neha","om","pooja","rahul","sana","tarun","uma"]
def pool(k):
    return [NAMES[i % 20] + ("" if i < 20 else chr(97 + i // 20 % 26) + (chr(97 + i // 520) if i >= 520 else "")) for i in range(k)]
k = {"one": 1, "distinct": q, "few": 3}.get(kind, max(2, q // 3))
names = pool(k)
rng.shuffle(names)
print(q)
times = [rng.randint(0, 1439) for _ in range(q)]
if kind == "up":
    times.sort()
if kind == "down":
    times.sort(reverse=True)
if kind == "edge":
    times = [rng.choice([0, 1439]) for _ in range(q)]
for i in range(q):
    print(names[i] if kind == "distinct" else rng.choice(names), times[i])
