import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, base, kind = A[0], A[1], A[2], A[3], A[4], A[5]
print(t)
for _ in range(t):
    size = n if t == 1 else rng.randint(1, n)
    rules = m if t == 1 else rng.randint(0, m)
    b = base if t == 1 else rng.randint(1, base)
    spell = [[i] for i in range(b)]
    seen, table = set(), []
    for r in range(rules):
        for _ in range(30):
            if kind == "double":
                x = y = 0 if r == 0 else b + r - 1
            elif kind == "chain":
                x, y = (0 if r == 0 else b + r - 1), rng.randrange(b)
            else:
                x, y = rng.randrange(b + r), rng.randrange(b + r)
                if rng.random() < 0.3:
                    y = x
            if (x, y) not in seen and len(spell[x]) + len(spell[y]) <= (10 ** 9 if kind == "double" else 40):
                break
        else:
            break
        seen.add((x, y))
        table.append((x, y))
        spell.append(spell[x] + spell[y] if kind != "double" else [0])
    row = []
    while len(row) < size:
        if kind == "double":
            row += [0] * rng.randint(1, size)
        elif rng.random() < 0.85:
            row += rng.choice(spell)
        else:
            row.append(rng.randrange(b))
    row = row[:size]
    print(size, len(table), b)
    print(*row)
    for x, y in table:
        print(x, y)
