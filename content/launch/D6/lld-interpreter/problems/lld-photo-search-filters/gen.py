import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
tags, names = ["sea", "hill", "night", "family", "rain"], ["f", "g", "h", "k", "m"]
size, deep, rows, photos = {}, {}, [], 0


def query(room, level):
    """words, tags, depth"""
    x = rng.random()
    if room <= 1 or x < 0.25 or level > 8:
        return [rng.choice(tags)], 1, 1
    if x < 0.45:
        w, n, d = query(room - 1, level + 1)
        return ["not"] + w, n, d + 1
    if x < 0.6:
        w, n, d = query(room - 2, level + 1)
        return ["("] + w + [")"], n, d
    a, n, d = query(room // 2, level + 1)
    b, m, e = query(room // 2, level + 1)
    return a + [rng.choice(["and", "or"])] + b, n + m, d + e + 1


while len(rows) < q - 1:
    x, f = rng.random(), rng.choice(names)
    if x < 0.1 and photos < (40 if kind == "large" else 8):
        photos += 1
        rows.append(f"photo p{photos} " + " ".join(rng.sample(tags, rng.randint(1, 4))))
    elif not size or x < 0.3:
        w, n, d = query(40 if kind != "mix" else 14, 0)
        if len(w) <= 60:
            rows.append(f"read {f} " + " ".join(w))
            size[f], deep[f] = n, min(d, len(w))
    elif x < 0.38:
        a, b = rng.sample(tags, 2)
        rows.append(f"xor {f} {a} {b}")
        size[f], deep[f] = 2, 1
    elif x < 0.56:
        a, b, join = rng.choice(list(size)), rng.choice(list(size)), rng.choice(["and", "or"])
        if size[a] + size[b] <= 60 and max(deep[a], deep[b]) < 60:
            rows.append(f"{join} {f} {a} {b}")
            size[f], deep[f] = size[a] + size[b], max(deep[a], deep[b]) + 1
    elif x < 0.64:
        a = rng.choice(list(size))
        if deep[a] < 60:
            rows.append(f"not {f} {a}")
            size[f], deep[f] = size[a], deep[a] + 1
    else:
        rows.append(f"{rng.choice(['find', 'show'])} {rng.choice(list(size))}")
rows.append(f"show {rng.choice(list(size))}")
print(q)
print("\n".join(rows))
