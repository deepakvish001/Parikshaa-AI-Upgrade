import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, extra = A[1], A[2], A[3]


def chains(sizes, ring_share):
    rows = []
    cabin = 0
    for size in sizes:
        ring = size >= 2 and rng.random() < ring_share
        if ring:
            ids = [cabin + i + 1 for i in range(size)]
            cabin += size
            for i in range(size):
                rows.append((ids[i], ids[(i + 1) % size]))
        else:
            style = rng.randrange(3)
            count = size + [1, 0, -1][style]
            if count < 1:
                count = 1
            ids = [cabin + i + 1 for i in range(count)]
            cabin += count
            for i in range(size):
                if style == 0:
                    rows.append((ids[i], ids[i + 1]))
                elif style == 1:
                    left = ids[i]
                    right = ids[min(i + 1, count - 1)]
                    rows.append((left, right))
                else:
                    left = ids[max(i - 1, 0)]
                    right = ids[min(i, count - 1)]
                    rows.append((left, right))
    return rows, cabin


def split(total, biggest):
    out = []
    while total:
        s = min(total, rng.randint(1, biggest))
        out.append(s)
        total -= s
    return out


if kind == "mix":
    rows, cabins = chains(split(n, 4), 0.5)
elif kind == "rings":
    rows, cabins = chains(split(n, max(2, n)), 1.0)
elif kind == "paths":
    rows, cabins = chains(split(n, n), 0.0)
elif kind == "big":
    rows, cabins = chains([n], extra % 2)
elif kind == "halves":
    rows, cabins = chains([n // 2, n - n // 2], 0.5)
elif kind == "tiny":
    rows, cabins = chains(split(n, 2), 0.5)
elif kind == "shared":
    rows, cabins = [], 0
    for i in range(n):
        if i % 2 == 0:
            cabins += 1
        rows.append((cabins, cabins))
elif kind == "growing":
    sizes = []
    left, s = n, 1
    while left:
        s = min(left, s)
        sizes.append(s)
        left -= s
        s += 1
    rows, cabins = chains(sizes, 0.5)
else:
    rows, cabins = chains(split(n, 30), 0.3)
spare = 0
if kind in ("mix", "rings", "paths", "tiny", "shared"):
    spare = rng.randint(0, 2)
else:
    spare = [0, 3, 1000, 60000][extra % 4]
m = max(n, cabins) + spare
m = min(m, 120000)
name = list(range(1, m + 1))
rng.shuffle(name)
rng.shuffle(rows)
if extra == 7:
    t = 0
elif extra == 9:
    t = n
elif n <= 10:
    t = rng.randint(0, min(n, 3))
else:
    t = rng.choice([0, 1, 2, n // 10, n // 3])
print(n, m, t)
for a, b in rows:
    a, b = name[a - 1], name[b - 1]
    if rng.random() < 0.5:
        a, b = b, a
    print(a, b)
