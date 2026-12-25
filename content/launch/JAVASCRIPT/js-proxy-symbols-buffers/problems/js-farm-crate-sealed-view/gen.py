import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
words = ["okra", "beet", "kale", "yam", "corn", "peas"]
def weight():
    if kind == "edge":
        return rng.choice([0, 1, 99, 100, 101, 1000])
    if kind == "small":
        return rng.randint(0, 5)
    return rng.randint(0, 200)
def change():
    if kind == "edge":
        return rng.choice([-1000, -100, -1, 0, 1, 100, 1000])
    return rng.randint(-60, 60)
print(q)
count = 0
for i in range(q):
    if count == 0 or (i < 3 and count < 2):
        print("NEW", rng.choice(words), weight())
        count += 1
        continue
    op = rng.choice(["NEW", "VIEW", "ADD", "ADD", "KG", "NUM", "TEXT", "PLUS", "BIGGER", "KIND", "MARK", "LABEL"])
    if kind == "views" and rng.random() < 0.3:
        op = "VIEW"
    h = rng.randint(1, count)
    if kind == "views" and rng.random() < 0.6:
        h = rng.randint(max(1, count // 2), count)
    if op == "NEW":
        print("NEW", rng.choice(words), weight())
        count += 1
    elif op == "VIEW":
        print("VIEW", h)
        count += 1
    elif op == "ADD":
        print("ADD", h, change())
    elif op in ("PLUS", "BIGGER"):
        print(op, h, rng.randint(1, count))
    elif op == "MARK":
        print("MARK", h, rng.choice(words))
    else:
        print(op, h)
