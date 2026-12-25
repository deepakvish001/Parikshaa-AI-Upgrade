import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]


def word(L, ab="ab"):
    return "".join(rng.choice(ab) for _ in range(L))


def tm(L, flip=0):
    return "".join("ab"[(bin(i).count("1") + flip) % 2] for i in range(L))


words = []
if kind in ("small", "one", "nest", "twins"):
    n = A[2]
    pool = [word(rng.randint(1, 3), "a" if kind == "one" else "ab") for _ in range(3)]
    for _ in range(n):
        r = rng.random()
        v = rng.choice(pool)
        if kind == "twins" or r < 0.35:
            words.append(v)
        else:
            b = word(rng.randint(1, 3 if kind != "nest" else 1), "a" if kind in ("one", "nest") else "ab")
            words.append(b + v + b)
elif kind == "large":
    pool = [word(rng.randint(1, 4)) for _ in range(40)]
    left = 400000
    while len(words) < 100000 and left > 420:
        v = rng.choice(pool)
        if rng.random() < 0.5:
            b = word(rng.randint(1, A[2]))
            v = b + v + b
        words.append(v)
        left -= len(v)
elif kind == "many":
    words = [word(rng.randint(1, 3)) for _ in range(100000)]
elif kind == "same":
    words = ["abc"] * 100000
elif kind == "long":
    words = ["a" * 300000] + ["a" * L for L in range(2, 400, 2)]
elif kind == "layers":
    words = ["a" * 2000] * 100 + ["a" * L for L in range(2, 601)]
    words = words[:600]
elif kind == "thue":
    words = [tm(2048), "c" + tm(2048, 1) + "c", tm(4096, 1), "dd" + tm(4096) + "dd"]
    words += ["c" + tm(2048) + "c"] * A[2]
rng.shuffle(words)
print(len(words))
print("\n".join(words))
