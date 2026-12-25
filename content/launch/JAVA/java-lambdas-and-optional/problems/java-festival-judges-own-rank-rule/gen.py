import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, q, kind = A[1], A[2], A[3]
letters = ["c", "m", "k"]
rng.shuffle(letters)
B = 2000000000
words = [rng.choice("+-") + x for x in letters]
print(m, q)
print(*words)
for i in range(q):
    s = rng.randint(1, m)
    if kind == "tie":
        v = [7, 7, 7]
    elif kind == "two":
        v = [rng.randint(0, 1) for _ in range(3)]
    elif kind == "wide":
        v = [rng.choice([-B, -B + 1, -1, 0, 1, B - 1, B]) for _ in range(3)]
    elif kind in ("up", "down"):
        x = i if kind == "up" else q - i
        v = [0, 0, 0]
        for j, w in enumerate(words):
            if j == 2:
                v["cmk".index(w[1])] = x if w[0] == "+" else -x
    elif kind == "full":
        v = [rng.randint(-B, B) for _ in range(3)]
    else:
        v = [rng.randint(-3, 3) for _ in range(3)]
    print(s, *v)
