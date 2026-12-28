import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    abc = "abcdefghij" if kind == "full" else rng.choice(["ab", "abc", "a"])
    if kind == "long":
        abc = "ab"
    v = 5000 if kind == "full" else 60 if kind == "long" else rng.randint(1, 14)
    top = 20 if kind == "long" else 6 if kind == "full" else 4
    stamps, seen = [], set()
    if kind in ("easy", "full", "long"):
        stamps = [m + c for c in abc for m in ("", "##")][:v]
        seen = set(stamps)
    for _ in range(v * 4):
        s = rng.choice(["", "##"]) + "".join(rng.choice(abc) for _ in range(rng.randint(1, top)))
        if s not in seen and len(stamps) < v:
            seen.add(s)
            stamps.append(s)
    if kind != "full":
        rng.shuffle(stamps)
    if kind == "long":
        m, limit = n // 5000, 5000
        words = ["".join(rng.choice(abc) for _ in range(5000)) for _ in range(m)]
    else:
        m = n if kind == "full" else rng.randint(1, n)
        words = []
        for _ in range(m):
            w = "".join(rng.choice(abc) for _ in range(rng.randint(1, 9 if kind == "full" else 7)))
            if kind != "full" and rng.random() < 0.6:
                w = "".join(rng.choice(stamps).replace("##", "") for _ in range(rng.randint(1, 3)))
            words.append(w)
        limit = 8 if kind == "full" else len(rng.choice(words)) if kind == "limit" else rng.randint(4, 20)
    out += ["%d %d %d" % (len(stamps), m, limit), " ".join(stamps), " ".join(words)]
print("\n".join(out))
