import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

size, q, kind = A[1], A[2], A[3]
words = ["Anu", "Bala", "Dev", "Gita", "Jai", "Kabir", "Mira", "Om"]
shelf = {}
for name in "abcde":
    shelf[name] = [rng.choice(words) for _ in range(0 if kind == "empty" else rng.randint(0, size))]
    print(len(shelf[name]), *shelf[name])
weights = {"mix": (2, 2, 3, 3, 2), "share": (6, 1, 4, 3, 1), "cuts": (2, 1, 2, 8, 1), "joins": (3, 1, 2, 1, 6), "empty": (2, 2, 2, 4, 2)}[kind]
rows = []
for _ in range(q):
    op = rng.choices(["same", "copy", "add", "cut", "join"], weights)[0]
    x, y, z = (rng.choice("abcde") for _ in range(3))
    if op == "join" and len(shelf[y]) + len(shelf[z]) > 100:
        op = "copy"
    if op == "add" and len(shelf[x]) >= 100:
        op = "same"
    if op == "same":
        shelf[x] = shelf[y]
        rows.append("same %s %s" % (x, y))
    elif op == "copy":
        shelf[x] = shelf[y][:]
        rows.append("copy %s %s" % (x, y))
    elif op == "add":
        w = rng.choice(words)
        shelf[x].append(w)
        rows.append("add %s %s" % (x, w))
    elif op == "join":
        shelf[x] = shelf[y] + shelf[z]
        rows.append("join %s %s %s" % (x, y, z))
    else:
        n = len(shelf[y])
        i = rng.choice([0, -1, -2, rng.randint(-n - 2, n + 2), -100, 100])
        k = rng.choice([0, 1, 2, rng.randint(0, n + 1), 100])
        source = shelf[y]
        start = max(n + i, 0) if i < 0 else min(i, n)
        gone = source[start:start + k]
        del source[start:start + k]
        shelf[x] = gone
        rows.append("cut %s %s %d %d" % (x, y, i, k))
print(len(rows))
for row in rows:
    print(row)
