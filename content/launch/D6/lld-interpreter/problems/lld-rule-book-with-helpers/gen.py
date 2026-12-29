import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names, helpers = ["age", "days", "limit", "max"], ["max", "twice", "mid", "tick", "best"]
kinds = {"tick": 0, "twice": 1, "max": 2, "mid": 3}
have, rows = {"a": {}, "b": {}}, []
top = 100000 if kind == "large" else 6


def text(book, room, deep=0):
    x = rng.random()
    if room < 3 or x < 0.3 or deep > 6:
        return [str(rng.randint(0, top)) if rng.random() < 0.45 else rng.choice(names)]
    if x < 0.42:
        return ["("] + text(book, room - 2, deep + 1) + [")"]
    if x < 0.65 and have[book]:
        name = rng.choice(list(have[book]))
        count = have[book][name]
        if rng.random() < 0.06:
            count = rng.randint(0, 4)
        out = [name, "("]
        for i in range(count):
            out += ([","] if i else []) + text(book, (room - 3) // max(1, count) - 1, deep + 1)
        return out + [")"]
    sign = rng.choice(["+", "-", "-", "<", ">", "=", "and", "or", "and", "or"])
    return text(book, room // 2, deep + 1) + [sign] + text(book, room // 2, deep + 1)


def spoil(words):
    at = rng.randrange(len(words))
    x = rng.random()
    if x < 0.35:
        return words[:at] + words[at + 1:]
    if x < 0.6:
        return words[:at]
    new = rng.choice(["(", ")", ",", "+", "<", "and", "or", "7", "days", "best"])
    return words[:at] + [new] + words[at + (x < 0.8):]


while len(rows) < q - 1:
    x, r, b = rng.random(), rng.choice(["p", "q", "r", "s"]), rng.choice("ab")
    if x < 0.12 or (not have["a"] and x < 0.6):
        name = rng.choice(helpers)
        k = name if name in kinds and rng.random() < 0.7 else rng.choice(list(kinds))
        rows.append(f"helper {b} {name} {k}")
        have[b][name] = kinds[k]
    elif x < 0.26:
        rows.append(f"set {rng.choice(names)} {rng.randint(0, top)}")
    elif x < 0.31:
        rows.append(f"drop {rng.choice(names)}")
    elif x < 0.58:
        words = text(b, 38 if kind != "mix" else 16)
        if rng.random() < (0.7 if kind == "broken" else 0.25):
            words = spoil(words)
        if 1 <= len(words) <= 40:
            rows.append(f"rule {r} {b} " + " ".join(words))
    else:
        rows.append(f"value {r}")
rows.append(f"value {rng.choice(['p', 'q', 'r', 's'])}")
print(q)
print("\n".join(rows))
