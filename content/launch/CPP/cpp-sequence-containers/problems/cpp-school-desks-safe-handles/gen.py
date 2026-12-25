import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
if kind == "middle":
    half = q // 2
    for i in range(half):
        print(1 + i % 2, rng.randint(0, 1000))
    for _ in range(q - half):
        print(7, half // 2 + rng.randint(0, 50))
else:
    row = []
    joined = 0
    for _ in range(q):
        r = rng.randint(1, 100)
        join = {"grow": 70, "shrink": 30, "front": 45, "slips": 40}.get(kind, 40)
        leave = {"grow": 3, "shrink": 45, "front": 15, "slips": 10}.get(kind, 18)
        if r <= join or joined == 0:
            t = 1 if kind == "front" else rng.randint(1, 2)
            joined += 1
            row.insert(0 if t == 1 else len(row), joined) if q <= 200 else row.append(joined)
            print(t, rng.choice([0, 1000, rng.randint(0, 1000)]))
        elif r <= join + leave:
            t = rng.randint(3, 4)
            if row:
                if q <= 200:
                    row.pop(0 if t == 3 else -1)
                else:
                    row.pop()
            print(t)
        else:
            t = rng.choice([5, 8, 8] if kind == "slips" else [5, 6, 7, 8])
            if t in (5, 8):
                if row and rng.randint(1, 100) <= 75:
                    k = rng.choice([row[0], row[-1], rng.choice(row)])
                else:
                    k = rng.randint(1, joined)
                print(t, k, rng.randint(1, 100)) if t == 5 else print(t, k)
            else:
                p = rng.randint(1, max(1, len(row)) + (1 if rng.randint(1, 10) == 1 else 0))
                print(t, p, rng.randint(1, 100)) if t == 6 else print(t, p)
