import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

s, q, kind = A[1], A[2], A[3]
rich = 1000000000 if kind == "rich" else 50
print(s, q)
print(*[rng.randint(0, rich) for _ in range(s)])
amount = lambda: 1000 if kind == "rich" else rng.randint(0, 9)
def order(into, src):
    return f"{into} {len(src)} {' '.join(map(str, src))} {amount()}"
def pick(pool, most=3):
    k = rng.randint(1, min(most, len(pool) - 1))
    chosen = rng.sample(pool, k + 1)
    return chosen[0], chosen[1:]
pairs = 0
every = max(1, q // 40)
for i in range(q):
    pair = kind in ("cross", "apart", "share", "mix") and pairs < 100 and (i % every == 0) and (kind != "mix" or rng.randint(1, 2) == 1)
    if kind == "solo":
        pair = False
    if not pair:
        a, src = pick(range(1, s + 1))
        print("1", order(a, src))
        continue
    pairs += 1
    style = kind if kind != "mix" else rng.choice(["cross", "apart", "share"])
    if style == "cross":
        a, b = rng.sample(range(1, s + 1), 2)
        print("2", order(a, [b]), order(b, [a]))
    elif style == "apart":
        seats = rng.sample(range(1, s + 1), 4)
        print("2", order(seats[0], [seats[1]]), order(seats[2], [seats[3]]))
    else:
        four = rng.sample(range(1, s + 1), 4)
        x, src = pick(four)
        y, other = pick(four)
        print("2", order(x, src), order(y, other))
