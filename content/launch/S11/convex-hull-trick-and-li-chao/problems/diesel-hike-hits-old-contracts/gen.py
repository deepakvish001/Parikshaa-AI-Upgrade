import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
ev = []
if kind in ("small", "nohike", "zero", "late"):
    for i in range(q):
        t = rng.choice([1, 1, 2, 3, 3])
        if kind == "nohike" and t == 2:
            t = 1
        if kind == "late" and i < 3:
            t = 3 if i < 2 else 2
        if t == 1:
            if kind == "zero":
                ev.append((1, rng.choice([0, 5]), rng.choice([0, 1])))
            else:
                ev.append((1, rng.randint(0, 60), rng.randint(0, 10)))
        elif t == 2:
            if kind == "zero":
                ev.append((2, rng.choice([0, 0, 2]), rng.choice([0, 0, 3])))
            else:
                ev.append((2, rng.randint(0, 4), rng.randint(0, 15)))
        else:
            ev.append((3, rng.randint(1, 12)))
    ev[-1] = (3, rng.randint(1, 12))
elif kind == "random":
    for _ in range(q):
        t = rng.choice([1, 2, 3])
        if t == 1:
            ev.append((1, rng.randint(0, 10 ** 9), rng.randint(0, 10 ** 6)))
        elif t == 2:
            ev.append((2, rng.randint(0, 10 ** 4), rng.randint(0, 10 ** 9)))
        else:
            ev.append((3, rng.randint(1, 10 ** 9)))
    ev[-1] = (3, 10 ** 9)
elif kind == "huge":
    half = q // 2
    ev.append((1, 10 ** 9, 10 ** 6))
    ev += [(2, 10 ** 4, 10 ** 9)] * (half - 1)
    for i in range(q - half):
        if i % 50 == 0:
            ev.append((1, 10 ** 9 - i, 10 ** 6 - i % 7))
        elif i % 2:
            ev.append((2, 10 ** 4, 10 ** 9))
        else:
            ev.append((3, 10 ** 9 - rng.randint(0, 1000)))
    ev[-1] = (3, 10 ** 9)
elif kind == "tangent":
    half = q // 2
    xs = list(range(1, half + 1))
    order = list(range(half))
    rng.shuffle(order)
    for k in order:
        r = 2 * (half - k)
        ev.append((1, k * (k + 1), r))
    for i in range(q - half):
        if i % 2000 == 1999:
            ev.append((2, rng.randint(0, 3), rng.randint(0, 100)))
        else:
            ev.append((3, rng.randint(1, half)))
    ev[-1] = (3, half)
elif kind == "waves":
    step = 0
    while len(ev) < q:
        step += 1
        for _ in range(rng.randint(1, 30)):
            ev.append((1, rng.randint(0, 10 ** 6), rng.randint(0, 1000)))
        ev.append((2, rng.randint(0, 100), rng.randint(0, 10 ** 6)))
        for _ in range(rng.randint(1, 30)):
            ev.append((3, rng.randint(1, 10 ** 6)))
    ev = ev[:q]
    ev[-1] = (3, 1000)
else:
    half = q // 2
    for i in range(half):
        ev.append((1, 10 ** 9 - i, i % 1000))
    for i in range(q - half):
        ev.append((2, 1, 1) if i % 2 == 0 else (3, rng.randint(1, 10 ** 6)))
    ev[-1] = (3, 1)
print(len(ev))
for e in ev:
    print(*e)
