import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, m, g, n, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    names = [ord(c) for c in ("<|>abcdefghij" if kind == "full" else "<a>b" if kind != "two" else "ab")]
    size = n if kind == "full" else rng.randint(1, n)
    want = g if kind == "full" else rng.randint(1, g)
    marks = []
    for _ in range(want * 4):
        if len(marks) == want:
            break
        if marks and rng.random() < 0.6:
            mark = list(rng.choice(marks))
            if rng.random() < 0.6:
                mark = mark + [rng.choice(names) for _ in range(rng.randint(1, 2))]
            else:
                mark = mark[rng.randint(0, len(mark) - 1):] + [rng.choice(names)]
        else:
            mark = [rng.choice(names) for _ in range(rng.randint(2, 4))]
        if len(mark) <= 12 and mark not in marks:
            marks.append(mark)
    rng.shuffle(marks)
    pieces, rows, seen = list(names), [], set()
    pool = rng.sample(range(256, 100000), m)
    for i in range(m if kind == "full" else rng.randint(1, m)):
        pair = (rng.choice(pieces), rng.choice(pieces))
        if pair not in seen:
            seen.add(pair)
            rows.append((pair[0], pair[1], pool[i]))
            pieces.append(pool[i])
    if kind == "mixed":
        rng.shuffle(rows)
    text = []
    while len(text) < size:
        dice = rng.random()
        if dice < 0.3:
            text += rng.choice(marks)
        elif dice < 0.45:
            text += rng.choice(marks)[:-1]
        else:
            text += [rng.choice(names) for _ in range(rng.randint(1, 60 if kind == "full" else 4))]
    text = text[:size]
    ids = rng.sample(range(100000, 200000), len(marks))
    open_share = 0.5 if kind == "closed" else 0.8
    out.append("%d %d %d" % (len(rows), len(marks), size))
    out += ["%d %d %d" % r for r in rows]
    out += [" ".join(map(str, [i, 1 if rng.random() < open_share else 0, len(x)] + x)) for i, x in zip(ids, marks)]
    out.append(" ".join(map(str, text)))
print("\n".join(out))
