import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
NAMES = ["asha","bilal","chetan","divya","esha","farhan","gita","harsh","isha","jatin","kiran","lata","manoj","neha","om","pooja","rahul","sana","tarun","uma"]
def pool(k):
    return [NAMES[i % 20] + ("" if i < 20 else chr(97 + i // 20 % 26) + (chr(97 + i // 520) if i >= 520 else "")) for i in range(k)]
houses = ["agni", "jal", "prithvi", "vayu"]
if kind == "one":
    houses = ["vayu"]
elif kind == "many":
    houses = ["h" + chr(97 + i // 26) + chr(97 + i % 26) for i in range(min(n, 300))]
rng.shuffle(houses)
k = {"same": 2, "distinct": n}.get(kind, max(2, min(n * 2 // 3, 500)))
names = pool(k)
print(n)
for i in range(n):
    name = names[i] if kind == "distinct" else rng.choice(names)
    house = houses[i * len(houses) // n] if kind == "blocks" else rng.choice(houses)
    print(name, house)
