import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

_, n, m, q, kind = A
letters = "ab" if kind == "prefix" else "abcdefghijklmnopqrstuvwxyz"
names = []
if kind == "prefix":
    m = min(m, 30)
while len(names) < m:
    word = "".join(rng.choice(letters) for _ in range(rng.randint(1, 4 if kind == "prefix" else 10)))
    if word not in names:
        names.append(word)
boards = []
for b in range(2):
    if kind == "same":
        boards.append([1] * n)
    else:
        boards.append([rng.randint(1, m) for _ in range(n)])
print(m, n, q)
print(*names)
for row in boards:
    print(*row)
for _ in range(q):
    r = rng.random()
    b = rng.randint(1, 2)
    if r < (0.7 if kind == "swaps" else 0.4):
        print(1, b, rng.randint(1, n), rng.randint(1, n))
    elif r < 0.8:
        word = rng.choice(names)
        if kind == "prefix" and rng.random() < 0.3:
            word = word[:max(1, len(word) - 1)]
        print(2, b, word)
    else:
        print(3, b, rng.randint(1, n))
