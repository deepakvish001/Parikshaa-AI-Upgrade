import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
plates, size = [], [0]


def cast(word):
    plates.append("C " + word)
    size.append(len(word))
    return len(plates)


def glue(a, b):
    plates.append(f"G {a} {b}")
    size.append(size[a] + size[b])
    return len(plates)


def tm(L, flip=0):
    return "".join("ab"[(bin(i).count("1") + flip) % 2] for i in range(L))


asks = []
if kind in ("small", "one", "prefix"):
    ab = "a" if kind == "one" else "ab"
    for _ in range(3):
        cast("".join(rng.choice(ab) for _ in range(rng.randint(1, 3))))
    for _ in range(A[2]):
        for _try in range(20):
            a, b = rng.randint(1, len(plates)), rng.randint(1, len(plates))
            if kind == "prefix":
                a = len(plates)
            if size[a] + size[b] <= 2000:
                glue(a, b)
                break
    asks = [(rng.randint(1, len(plates)), rng.randint(1, len(plates))) for _ in range(12)]
elif kind in ("deep", "tail", "twins"):
    a = cast("a")
    b = cast("b")
    x = cast("ab" * 3)
    chain = [a]
    for _ in range(58):
        chain.append(glue(chain[-1], chain[-1]))
    if kind == "deep":
        u, v = chain[-1], chain[-1]
        for i in range(19):
            u = glue(u, a)
            v = glue(v, b if i % 3 == 0 else a)
    elif kind == "tail":
        u = glue(chain[-1], a)
        v = glue(chain[-1], b)
    else:
        u = glue(chain[-1], chain[-2])
        v = glue(chain[-2], chain[-1])
    while len(plates) < (99 if kind != "words" else 100):
        u = glue(u, rng.choice([a, b]))
        v = glue(v, rng.choice([a, b]))
    pool = chain[-6:] + list(range(len(plates) - 25, len(plates) + 1))
    asks = [(rng.choice(pool), rng.choice(pool)) for _ in range(1000)]
elif kind == "far":
    a, b = cast("a"), cast("b")
    top = a
    for _ in range(59):
        top = glue(top, top)
    u, v = glue(top, a), glue(top, b)
    asks = [(u, v), (top, u)]
elif kind == "words":
    base = "".join(rng.choice("ab") for _ in range(4000))
    ids = [cast(base), cast(base), cast(base[:-1] + ("a" if base[-1] == "b" else "b")), cast(base[:2000])]
    while len(plates) < (99 if kind != "words" else 100):
        i, j = rng.choice(ids), rng.choice(ids)
        if size[i] + size[j] <= 10**18:
            ids.append(glue(i, j))
    asks = [(rng.choice(ids), rng.choice(ids)) for _ in range(1000)]
elif kind == "thue":
    t, u = cast(tm(2048)), cast(tm(2048, 1))
    z = cast("c" * 4096)
    for _ in range(A[2]):
        z = glue(z, z)
    x = glue(t, z)
    y = glue(u, z)
    asks = [(x, y), (t, u), (glue(z, x), glue(z, y))]
print(len(plates), len(asks))
print("\n".join(plates))
for x, y in asks:
    print(x, y)
