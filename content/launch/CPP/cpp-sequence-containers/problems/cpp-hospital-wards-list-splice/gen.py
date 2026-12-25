import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

w, q, kind = A[1], A[2], A[3]
print(w, q)
count = 0
for i in range(q):
    if kind == "shuttle":
        if i < q // 2:
            count += 1
            print(1, 1)
        else:
            print(2, 1 + i % 2, 2 - i % 2)
        continue
    weights = {"mix": [6, 2, 2, 2, 2, 2], "rush": [4, 1, 6, 1, 2, 1], "tail": [4, 1, 1, 6, 2, 1], "look": [3, 3, 1, 1, 5, 3]}[kind]
    t = rng.choices([1, 2, 3, 4, 5, 6], weights=weights)[0]
    if t == 6 and not count:
        t = 1
    if t == 1:
        count += 1
        print(1, rng.randint(1, w))
    elif t == 2 or t == 3:
        print(t, rng.randint(1, w), rng.randint(1, w))
    elif t == 4:
        print(4, rng.randint(1, w), rng.randint(1, w), rng.randint(1, 100 if rng.random() < 0.2 else 4))
    elif t == 5:
        print(5, rng.randint(1, w))
    else:
        print(6, rng.randint(1, count) if rng.random() < 0.7 else 1)
