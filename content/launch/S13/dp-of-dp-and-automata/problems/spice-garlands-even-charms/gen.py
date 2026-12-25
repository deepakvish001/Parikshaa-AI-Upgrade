import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, total, kind = A[1], A[2], A[3], A[4]
abc = "abcdefghijklmnopqrstuvwxyz"[:k]
charms = []
def put(word):
    if word and word not in charms and sum(map(len, charms)) + len(word) <= total:
        charms.append(word)
def word(length, letters):
    return "".join(rng.choice(letters) for _ in range(length))
if kind == "one":
    put(word(total, abc))
elif kind == "same":
    put(abc[0] * total)
elif kind == "nested":
    # each charm is the end of the next one
    base = word(total, abc[:2])
    for i in range(1, total + 1):
        put(base[-i:])
elif kind == "repeat":
    block = word(rng.randint(1, 3), abc[:3])
    put((block * total)[:max(1, total - 3)])
    put(block)
    put(word(1, abc))
elif kind == "letters":
    for x in abc:
        put(x)
elif kind == "powers":
    for i in range(1, total + 1):
        put(abc[0] * i)
elif kind == "pairs":
    for x in abc:
        for y in abc:
            if rng.random() < 0.5:
                put(x + y)
    put(abc[0])
else:
    top = rng.randint(1, 5)
    for _ in range(60):
        put(word(rng.randint(1, top), abc[:rng.randint(1, k)]))
        if len(charms) == 30:
            break
if not charms:
    put(abc[-1])
print(n, k, len(charms))
for x in charms:
    print(x)
