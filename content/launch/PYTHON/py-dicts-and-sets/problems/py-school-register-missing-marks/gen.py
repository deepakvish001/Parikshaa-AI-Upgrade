import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
NAMES = ["asha","bilal","chetan","divya","esha","farhan","gita","harsh","isha","jatin","kiran","lata","manoj","neha","om","pooja","rahul","sana","tarun","uma"]
def pool(k):
    return [NAMES[i % 20] + ("" if i < 20 else chr(97 + i // 20 % 26) + (chr(97 + i // 520) if i >= 520 else "")) for i in range(k)]
names = pool(n + max(3, n // 3 + 1))
rng.shuffle(names)
inside, outside = names[:n], names[n:]
print(n, q)
for x in inside:
    m = 0 if kind == "zero" else rng.choice([0, 1, 99, 100]) if kind == "edge" else rng.randint(0, 100)
    print(x, m)
for _ in range(q):
    miss = kind == "miss" or not inside or (kind != "hit" and rng.random() < 0.4)
    print(rng.choice(outside if miss else inside))
