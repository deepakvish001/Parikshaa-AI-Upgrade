import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
made = 0
def word(i):
    s = ""
    for _ in range(4):
        s = chr(97 + i % 26) + s
        i //= 26
    return s
print(q)
for i in range(q):
    if kind == "distinct":
        print(1, word(i), 1 + i % 100, 1 + i % 7)
        continue
    if kind == "rich":
        print(1, "bat", 100, 100000 - rng.randint(0, 2))
        continue
    t = 2 if made and rng.random() < 0.25 else 1
    if made and rng.random() < 0.2:
        print(3, rng.randint(1, made))
        continue
    edge = [-1000000, -1, 0, 1, 100, 101, 1000000]
    q2 = rng.choice(edge) if rng.random() < 0.25 else rng.randint(1, 3)
    if t == 2:
        print(2, rng.randint(1, made), q2)
        if 1 <= q2 <= 100:
            made += 1
        continue
    item = rng.choice(["bat", "Bat", "BAT", "ball", "Ball", "pad"] if kind != "bad" else ["bat", "b4t", "pad!", "7", "a_b", "Ok"])
    price = rng.choice(edge + [100000, 100001]) if rng.random() < 0.25 else rng.randint(1, 3)
    print(1, item, q2, price)
    if item.isalpha() and 1 <= q2 <= 100 and 1 <= price <= 100000:
        made += 1
