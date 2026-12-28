import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, size, kind = A[0], A[1], A[2], A[3]
BASE = ["nahi", "achha", "theek", "bahut", "zyada", "phir", "kyon", "mein", "hain", "dhoop", "gaadi", "jhooth", "wahan", "khana", "sabzi", "chhota", "pakka", "raat"]
out = [str(t)]
def noisy(w):
    for _ in range(rng.randint(0, 3)):
        r = rng.randint(0, 6)
        i = rng.randrange(len(w))
        if r == 0:
            w = w[:i] + w[i] * rng.randint(2, 3) + w[i + 1:]
        elif r == 1:
            w = w.replace("ee", "i") if "ee" in w else w.replace("i", "ee", 1)
        elif r == 2:
            w = w.replace("oo", "u") if "oo" in w else w.replace("u", "oo", 1)
        elif r == 3:
            w = w.replace("z", "j") if "z" in w else w.replace("w", "v")
        elif r == 4 and w[-1] in "aeiou":
            w += "n"
        elif r == 5:
            w = w.replace("ph", "f") if "ph" in w else w.replace("cch", "chch")
        else:
            w = w[:i] + w[i] + ("h" if w[i] in "bcdgjkt" else "") + w[i + 1:]
        w = w[:12]
    return w
for _ in range(t):
    n = size if kind in ("full", "same") else rng.randint(1, size)
    if kind == "raw":
        letters = rng.choice(["ehn", "cha", "phfo", "aeitn", "wvzj", "oupn", "dhin"])
        pool = ["".join(rng.choice(letters) for _ in range(rng.randint(1, 6))) for _ in range(rng.randint(2, 14))]
    elif kind == "full":
        pool = ["".join(rng.choice("aeiouhkctdnmpwz") for _ in range(rng.randint(3, 5))) for _ in range(n // 8)]
        pool = [noisy(w) for w in pool for _ in range(4)]
    elif kind == "same":
        pool = ["n" * rng.randint(1, 3) + "a" * rng.randint(1, 3) + "h" * rng.randint(1, 3) + "i" * rng.randint(1, 3) for _ in range(81)]
    else:
        some = rng.sample(BASE, rng.randint(1, 4))
        pool = [noisy(rng.choice(some)) for _ in range(rng.randint(2, 12))]
    words = [rng.choice(pool) for _ in range(n)]
    keep = []
    if rng.random() < 0.6:
        seen = sorted(set(pool))
        keep = rng.sample(seen, rng.randint(0, min(len(seen), 1000) // 3))
    out += [str(n), " ".join(words), " ".join([str(len(keep))] + keep)]
print("\n".join(out))
