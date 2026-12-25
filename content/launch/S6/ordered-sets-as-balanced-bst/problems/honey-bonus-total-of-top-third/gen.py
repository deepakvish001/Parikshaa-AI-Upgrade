import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: seed q maxweight removepercent, or: seed mode (equal|heavy|shrink|drain|rising|few)
if isinstance(A[1], str):
    mode, q, rows, have = A[1], 60000, [], []
    if mode in ("equal", "few"):
        for _ in range(q):
            if have and rng.random() < 0.4:
                rows.append(("remove", have.pop(rng.randrange(len(have)))))
            else:
                have.append(10**9 if mode == "equal" else rng.choice((5, 6, 7)))
                rows.append(("add", have[-1]))
    elif mode == "heavy":  # totals far past 32 bits
        rows = [("add", 10**9 - rng.randrange(10)) for _ in range(q)]
    elif mode == "shrink":  # the heaviest jars leave first
        have = [rng.randint(1, 10**9) for _ in range(q // 2)]
        rows = [("add", v) for v in have]
        rows += [("remove", v) for v in sorted(have, reverse=True)]
    elif mode == "drain":  # the store is filled a little and emptied again
        while len(rows) < q - 20:
            have = [rng.randint(1, 100) for _ in range(rng.randint(1, 8))]
            rows += [("add", v) for v in have]
            rng.shuffle(have)
            rows += [("remove", v) for v in have]
    else:  # rising: every jar heavier than all before, then the lightest leave
        h = 40000
        rows = [("add", 1000 + 7 * i) for i in range(h)]
        rows += [("remove", 1000 + 7 * i) for i in range(q - h)]
    print(len(rows))
    for row in rows:
        print(*row)
    sys.exit()

q, hi, removes = A[1], A[2], A[3]
print(q)
have = []
for _ in range(q):
    if have and rng.randrange(100) < removes:
        i = rng.randrange(len(have))
        have[i], have[-1] = have[-1], have[i]
        print("remove", have.pop())
    else:
        v = rng.randint(1, hi)
        have.append(v)
        print("add", v)
