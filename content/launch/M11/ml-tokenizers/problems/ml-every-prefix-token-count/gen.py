import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, base, longest, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]


def encode(row, rules, b):
    while len(row) > 1:
        best = min(rules.get(p, 10 ** 9) for p in zip(row, row[1:]))
        if best == 10 ** 9:
            break
        made, i = [], 0
        while i < len(row):
            if i + 1 < len(row) and rules.get((row[i], row[i + 1])) == best:
                made.append(b + best)
                i += 2
            else:
                made.append(row[i])
                i += 1
        row = made
    return row


print(t)
for _ in range(t):
    size = n if t == 1 else rng.randint(1, n)
    want = m if t == 1 else rng.randint(0, m)
    b = base if t == 1 or kind == "run" else rng.randint(1, base)
    spell, rules, table = [[i] for i in range(b)], {}, []
    for _ in range(12 * want):
        if len(table) == want:
            break
        x, y = rng.randrange(len(spell)), rng.randrange(len(spell))
        if kind == "short":
            x = rng.randrange(min(len(spell), 3 * b))
        s = spell[x] + spell[y]
        if len(s) > longest or encode(s, rules, b) != [x, y]:
            continue
        rules[(x, y)] = len(table)
        table.append((x, y))
        spell.append(s)
    row = []
    while len(row) < size:
        row += rng.choice(spell) if rng.random() < 0.7 else [rng.randrange(b)]
    print(size, len(table), b)
    print(*row[:size])
    for x, y in table:
        print(x, y)
