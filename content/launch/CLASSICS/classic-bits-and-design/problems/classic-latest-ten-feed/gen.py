import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind, n = A[1], A[2], A[3]
print(n, q)
follows = {}
def follow(a, b):
    s = follows.setdefault(a, set())
    if a != b and b not in s and len(s) >= 100:
        print(4, a)
        return
    if a != b:
        s.add(b)
    print(2, a, b)
for i in range(q):
    if kind == "hidden":
        if i < q // 2:
            print(1, rng.randint(2, n))
        else:
            print(4, 1)
        continue
    if kind == "hub":
        if i < 100:
            follow(1, i + 2)
        elif i < q // 2:
            print(1, rng.randint(2, 101))
        else:
            print(4, 1)
        continue
    if i == q - 1:
        print(4, rng.randint(1, min(n, 3)))
        continue
    t = rng.choices([1, 2, 3, 4], [35, 25, 12, 28])[0]
    a = rng.randint(1, n)
    b = rng.randint(1, n)
    if t == 1:
        print(1, a)
    elif t == 2:
        follow(a, b)
    elif t == 3:
        if follows.get(a) and rng.random() < 0.8:
            b = rng.choice(sorted(follows[a]))
        follows.get(a, set()).discard(b)
        print(3, a, b)
    else:
        print(4, a)
