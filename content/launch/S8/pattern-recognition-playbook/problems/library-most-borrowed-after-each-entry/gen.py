import random
import sys

# Args: seed q books back. back >= 0: percent of returns. -1: all books different;
# -2: borrow many, then return the shown book each time; -3: two hot books overtake
# each other; -4: ever smaller numbers, all level; -5: one book flickers over many
# level ones; -6: the shelf is emptied again and again.
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, books, back = A[1], A[2], A[3]
print(q)
out = []
if back <= -2:
    rows = []
    if back == -2:
        half = q // 2
        ids = rng.sample(range(1, books + 1), half)
        rows = [("+", x) for x in ids] + [("-", x) for x in sorted(ids)]
    elif back == -3:
        a, b = books, books - 1
        rows = [("+", a), ("+", b)]
        while len(rows) < q:
            rows += [("+", a), ("+", b), ("-", a), ("+", a), ("-", b), ("+", b)]
    elif back == -4:
        rows = [("+", books - i) for i in range(q)]
    elif back == -5:
        rows = [("+", x) for x in range(2, q // 2 + 2)]
        while len(rows) < q:
            rows += [("+", books), ("-", books)]
    else:
        while len(rows) < q:
            ids = [rng.randint(1, books) for _ in range(rng.randint(1, 40))]
            rows += [("+", x) for x in ids]
            rng.shuffle(ids)
            rows += [("-", x) for x in ids]
    rows = rows[:q]
    for row in rows:
        print(*row)
    sys.exit()
for i in range(q):
    if back < 0:
        print("+", i + 1)
    elif out and rng.randint(1, 100) <= back:
        x = out.pop(rng.randrange(len(out)))
        print("-", x)
    else:
        x = rng.randint(1, books)
        out.append(x)
        print("+", x)
