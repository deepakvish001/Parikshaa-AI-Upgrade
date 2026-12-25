import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
def word():
    return "".join(rng.choice("abc") for _ in range(rng.randint(1, 8 if q < 100 else 2)))
print(q)
if kind == "pass":
    print("1 a")
    print("1 b")
    half = q // 2
    for i in range(half):
        print(2, 0, word())
    cur = 0
    for i in range(q - half - 3):
        print(4, cur, 1 - cur)
        cur = 1 - cur
    print(6, cur)
    raise SystemExit
size = []
alive = []
reports = 0
for i in range(q):
    live = [x for x in alive] if len(alive) < 40 else rng.sample(alive, 40)
    k = rng.choice([1, 2, 2, 2, 3, 4, 4, 5, 6, 6] if kind == "mix" else [1, 2, 2, 4, 4, 4, 6, 3])
    if not alive or (len(alive) < 2 and k == 4):
        k = 1
    if k == 1 and len(size) >= (1000 if q > 100 else 8):
        k = 2 if alive else 1
    if k == 5 and len(alive) <= 5 and len(size) >= 8:
        k = 2
    x = rng.choice(live) if live else 0
    if k == 3 and size[x] == 0:
        k = 2
    if k == 6:
        if reports >= 900:
            k = 2
        else:
            reports += 1
    if k == 1:
        print(1, word())
        alive.append(len(size))
        size.append(0)
    elif k == 2:
        print(2, x, word())
        size[x] += 1
    elif k == 3:
        print(3, x, rng.randrange(size[x]))
        size[x] -= 1
    elif k == 4:
        y = rng.choice([z for z in alive if z != x])
        print(4, x, y)
        size[y] += size[x]
        size[x] = 0
    elif k == 5:
        print(5, x)
        alive.remove(x)
    else:
        print(6, x)
