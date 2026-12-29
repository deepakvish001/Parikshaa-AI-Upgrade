import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
rows, size, order, boards, mine = [], {}, [], {}, []
top = 1000000 if kind == "large" else 9
WORDS = ["heavy", "long", "costly", "closed", "strike", "small"]


def fresh(n):
    name = f"r{len(order) + 1}"
    order.append(name)
    size[name] = n
    return name


while len(rows) < q - 1:
    x = rng.random()
    if x < 0.16 or len(order) < 3:
        f = rng.choice(["weight", "length", "value"])
        name = fresh(1)
        mine.append(name)
        rows.append(f"most {name} {f} {rng.randint(0, top)} {rng.choice(WORDS)}")
    elif x < 0.21 or (kind == "board" and len(boards) < 3):
        name = fresh(1)
        boards[name] = 0
        rows.append(f"notice {name}")
    elif x < 0.38:
        pool = order[-10:] + list(boards)[-3:]
        got, left = [], 190
        for _ in range(rng.choice([1, 2, 2, 3, 3, 4, 6])):
            r = rng.choice(pool)
            if size[r] <= left:
                got.append(r)
                left -= size[r]
        if got:
            name = fresh(1 + sum(size[r] for r in got))
            mine.append(name)
            rows.append(" ".join([rng.choice(["every", "every", "oneof"]), name, str(len(got))] + got))
    elif x < 0.44:
        r = rng.choice(order[-10:])
        if size[r] < 190:
            name = fresh(1 + size[r])
            mine.append(name)
            rows.append(f"not {name} {r} {rng.choice(WORDS)}")
    elif x < 0.54 and boards:
        b = rng.choice(list(boards)[-3:])
        if boards[b] < 10 and rng.random() < 0.75:
            boards[b] += 1
            rows.append(f"put {b} {rng.choice(WORDS)}")
        else:
            boards[b] = 0
            rows.append(f"wipe {b}")
    elif x < 0.68:
        rows.append(f"parcel {rng.randint(0, top)} {rng.randint(0, top)} {rng.randint(0, top)}")
    else:
        rows.append(f"check {rng.choice(mine[-6:])}")
rows.append(f"check {mine[-1]}")
print(q)
print("\n".join(rows))
