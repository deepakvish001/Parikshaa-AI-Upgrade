import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
size = A[2]


def one(clerks, items, prices):
    c, i = rng.randint(1, clerks), rng.randint(1, items)
    word = rng.choice(["SET", "SET", "SET", "REMOVE", "UNDO", "UNDO", "UNDO", "REDO", "REDO", "PRICE", "WHO"])
    if word == "SET":
        return "SET %d %d %d" % (c, i, rng.randint(1, prices))
    if word == "REMOVE":
        return "REMOVE %d %d" % (c, i)
    if word in ("UNDO", "REDO"):
        return "%s %d" % (word, c)
    return "%s %d" % (word, i)


lines = []
if kind == "random":
    lines = [one(3, 3, 5) for _ in range(size)]
elif kind == "hot":
    lines = [one(4, 1, 3) for _ in range(size)]
elif kind == "solo":
    lines = [one(1, 3, 4) for _ in range(size)]
elif kind == "same":
    lines = [one(2, 1, 1) for _ in range(size)]
elif kind == "wide":
    lines = [one(10000, 10000, 1000000) for _ in range(size)]
elif kind == "mid":
    lines = [one(30, 20, 1000000) for _ in range(size)]
elif kind == "deep":
    half = size // 3
    lines = ["SET 1 %d %d" % (1 + k % 2, rng.randint(1, 1000000)) for k in range(half)]
    lines += ["UNDO 1"] * half
    lines += ["REDO 1"] * (size - 2 * half)
elif kind == "scan":
    # clerk 1's change and the change that blocks it lie at the bottom of a long list of active changes,
    # so a search from the end walks the whole list, twice for each UNDO 1
    lines = ["SET 1 1 500", "SET 3 1 600"]
    lines += ["SET %d %d %d" % (2 + k % 8, 2 + k % 8, rng.randint(1, 9)) for k in range(size * 3 // 8)]
    while len(lines) < size:
        lines.append(rng.choice(["UNDO 1"] * 8 + ["WHO 1", "PRICE 1"]))
print(len(lines))
print("\n".join(lines))
