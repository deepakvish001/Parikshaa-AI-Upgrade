import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]


def clear(table):
    # is one pair strictly the closest in every step?
    live = {i: 1 for i in range(len(table))}
    total = [row[:] for row in table]
    while len(live) > 1:
        ids = list(live)
        first = second = float("inf")
        for x, a in enumerate(ids):
            row, size = total[a], live[a]
            for b in ids[:x]:
                v = row[b] / (size * live[b])
                if v < second:
                    if v < first:
                        first, second, pair = v, first, (a, b)
                    else:
                        second = v
        if second - first < 0.00001:
            return False
        a, b = pair
        for c in ids:
            total[a][c] += total[b][c]
            total[c][a] = total[a][c]
        live[a] += live.pop(b)
    return True


def draw(m):
    name = list(range(m))
    rng.shuffle(name)
    nest = [rng.randrange(max(2, m // 12)) for _ in range(m)]
    small = m <= 12
    values = rng.sample(range(1, 200 if small else 1000001), m * (m - 1) // 2)
    table = [[0] * m for _ in range(m)]
    at = 0
    for i in range(m):
        for j in range(i):
            v = values[at]
            at += 1
            if kind == "grow":
                # one group swallows the others one by one
                v = i * (100 if small else 6000) + v % (90 if small else 5500)
            elif kind == "nest":
                v = v % (99 if small else 99999) + 1 + (0 if nest[i] == nest[j] else 300 if small else 400000)
            table[name[i]][name[j]] = table[name[j]][name[i]] = v
    return table


out = [str(t)]
for _ in range(t):
    m = n if n > 12 else rng.randint(min(4, n), n)
    table = draw(m)
    while not clear(table):
        table = draw(m)
    out.append(str(m))
    out += [" ".join(map(str, row)) for row in table]
print("\n".join(out))
