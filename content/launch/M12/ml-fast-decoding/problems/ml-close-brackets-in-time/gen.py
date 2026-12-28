import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, T, V, kind = A[0], A[1], A[2], A[3], A[4]
full = kind.startswith("full")
O, C = "([{", ")]}"
out = [str(t)]


def piece():
    r = rng.random()
    if r < 0.2:
        return rng.choice(["x", "y1", "if", "a", "7"])
    if r < 0.45:
        k = rng.randint(1, 3)
        return "".join(rng.choice(O) for _ in range(k))
    if r < 0.7:
        k = rng.randint(1, 3)
        return "".join(rng.choice(C) for _ in range(k))
    if r < 0.85:
        j = rng.randrange(3)
        return O[j] + rng.choice(["", "x"]) + C[j] + rng.choice(["", O[rng.randrange(3)], C[rng.randrange(3)]])
    return "".join(rng.choice(O + C) for _ in range(rng.randint(2, 6)))


for _ in range(t):
    steps = T if full else rng.randint(1, T)
    size = V if full else rng.randint(3, V)
    vocab = list(C) + list(O)[:max(0, size - 3)]
    while len(vocab) < size:
        vocab.append(piece())
    rng.shuffle(vocab)
    deep = steps if kind == "fulldeep" else rng.randint(0, min(steps, 6))
    start = "".join(rng.choice(O) for _ in range(deep))
    if rng.random() < 0.4:
        start = "a()" + start + "[x]"
    out += ["%d %d" % (steps, size), start or "-", " ".join(vocab)]
    wide = 2 if kind == "tie" else 1000 if full else 50
    for _ in range(steps):
        row = [rng.randint(-wide, wide) for _ in range(size + 1)]
        if kind in ("open", "fullopen"):
            row = [min(wide, x + wide // 2) if w < size and vocab[w][-1] in O else x for w, x in enumerate(row)]
        if full or rng.random() < (0.7 if kind != "end" else 0.0):
            row[-1] = -wide
        out.append(" ".join(map(str, row)))
print("\n".join(out))
