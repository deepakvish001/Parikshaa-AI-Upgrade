# Args: seed length q style (0 mixed, 1 add only, 2 equal spacing, 3 equal spacing then removal,
# 4 left to right, 5 same few points)
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

length, q, style = A[1], A[2], A[3]
q = min(q, 100000)
print(length, q)


def shaped(style):
    out = []
    if style in (2, 3):
        # equal spacing, fitted in random order: many blocks share the longest length
        k = q if style == 2 else q // 2
        step = max(1, length // (k + 1))
        xs = [step * i for i in range(1, k + 1) if step * i < length]
        rng.shuffle(xs)
        out = [("add", x) for x in xs]
        if style == 3:
            # then taken away again: blocks join and the longest keeps changing
            rng.shuffle(xs)
            out += [("remove", x) for x in xs]
    elif style == 4:
        # signals fitted from left to right, so an unbalanced tree turns into a chain
        step = max(1, length // (q + 1))
        out = [("add", step * i) for i in range(1, q + 1) if step * i < length]
    elif style == 5:
        # the same few points fitted and taken away again and again: old lengths come back
        mid = [length // 2, length // 4, length // 4 * 3]
        seen = set()
        while len(out) < q:
            x = rng.choice(mid)
            out.append(("remove" if x in seen else "add", x))
            seen ^= {x}
    return out[:q]


if style >= 2:
    ops = shaped(style)
    assert len(ops) == q
    for op, x in ops:
        print(op, x)
    sys.exit()
have, spots = set(), []
for _ in range(q):
    if spots and (len(have) >= length - 1 or (style == 0 and rng.random() < 0.4)):
        i = rng.randrange(len(spots))
        spots[i], spots[-1] = spots[-1], spots[i]
        x = spots.pop()
        have.discard(x)
        print("remove", x)
    else:
        x = rng.randrange(1, length)
        while x in have:
            x = rng.randrange(1, length)
        have.add(x)
        spots.append(x)
        print("add", x)
