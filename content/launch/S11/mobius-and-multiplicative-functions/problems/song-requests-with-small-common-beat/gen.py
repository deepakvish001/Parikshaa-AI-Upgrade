import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
q = n
songs = []
rows = []
rich = [83160, 98280, 55440, 75600]
for i in range(q):
    if kind == "small":
        code = lambda: rng.randint(1, 12)
        limit = rng.randint(1, 8)
        weights = (4, 2, 4)
    elif kind == "composite":
        code = lambda: rng.choice([6, 12, 30, 36, 60, 90])
        limit = rng.choice([1, 2, 3, 5, 6, 12, 29, 30])
        weights = (4, 2, 4)
    elif kind == "repeat":
        code = lambda: rng.choice([4, 6])
        limit = rng.choice([2, 4])
        weights = (3, 2, 4)
    elif kind == "rich":
        code = lambda: rng.choice(rich)
        limit = rng.choice([1, 120, 840, 100000, 27720])
        weights = (5, 1, 5)
    else:
        code = lambda: rng.randint(1, 100000)
        limit = rng.choice([1, 2, 10, 100000])
        weights = (5, 1, 5)
    t = rng.choices([1, 2, 3], weights)[0]
    if kind in ("rich", "half"):
        t = 1 if i < q // 2 else 3
    if t == 2 and not songs:
        t = 1
    if i == q - 1:
        t = 3
    if t == 1:
        x = code()
        songs.append(x)
        rows.append(f"1 {x}")
    elif t == 2:
        x = songs.pop(rng.randrange(len(songs)))
        rows.append(f"2 {x}")
    else:
        rows.append(f"3 {code()} {limit}")
print(q)
print("\n".join(rows))
