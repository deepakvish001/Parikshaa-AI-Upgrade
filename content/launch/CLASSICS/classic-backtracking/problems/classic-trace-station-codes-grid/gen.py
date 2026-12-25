import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
AZ = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"


def path_word(g, length):
    rows, cols = len(g), len(g[0])
    i, j = rng.randrange(rows), rng.randrange(cols)
    seen = {(i, j)}
    word = g[i][j]
    while len(word) < length:
        step = [(x, y) for x, y in ((i - 1, j), (i + 1, j), (i, j - 1), (i, j + 1)) if 0 <= x < rows and 0 <= y < cols and (x, y) not in seen]
        if not step:
            break
        i, j = rng.choice(step)
        seen.add((i, j))
        word += g[i][j]
    return word


def show(g, words):
    words = list(dict.fromkeys(words))[:3000]
    print(len(g), len(g[0]))
    for row in g:
        print("".join(row))
    print(len(words))
    for w in words:
        print(w)


def board(rows, cols, letters):
    return [[rng.choice(letters) for _ in range(cols)] for _ in range(rows)]


if kind in ("small", "tiny", "line", "prefix"):
    letters = "AB" if kind != "tiny" else "ABC"
    if kind == "line":
        g = board(1, rng.randint(1, 6), letters)
    elif kind == "tiny":
        g = board(rng.randint(1, 2), rng.randint(1, 2), letters)
    else:
        g = board(rng.randint(2, 4), rng.randint(2, 4), letters)
    words = []
    for _ in range(rng.randint(3, 12)):
        if rng.random() < 0.6:
            w = path_word(g, rng.randint(1, 6))
            words.append(w)
            if kind == "prefix":
                words.append(w[:max(1, len(w) // 2)])
                words.append(w + rng.choice(letters))
        else:
            words.append("".join(rng.choice(letters) for _ in range(rng.randint(1, 6))))
    show(g, words)
elif kind == "large":
    g = board(10, 10, AZ[:int(A[2])])
    words = []
    for _ in range(3000):
        if rng.random() < 0.5:
            words.append(path_word(g, rng.randint(3, 9)))
        else:
            words.append("".join(rng.choice(AZ[:int(A[2])]) for _ in range(rng.randint(3, 9))))
    show(g, words)
elif kind == "same":
    g = [["A"] * 10 for _ in range(10)]
    words = ["A" * 9, "A"]
    words += ["A" * 8 + x for x in AZ[1:]]
    words += ["A" * 7 + x + y for x in AZ[1:] for y in AZ[1:]]
    rng.shuffle(words)
    show(g, words[:int(A[2])])
elif kind == "islands":
    g = [["A"] * 10 for _ in range(10)]
    spots = [(1, 1), (1, 8), (8, 1), (8, 8), (4, 4), (5, 7)]
    for spot, ch in zip(spots, "BCDEFG"):
        g[spot[0]][spot[1]] = ch
    words = []
    for x in "BCDEFG":
        for y in "BCDEFG":
            for a in (5, 6, 7):
                words.append("A" * a + x + y)
                words.append("A" * (a - 2) + x + y + "AA")
            words.append("A" * 4 + x + "A" + y)
    rng.shuffle(words)
    show(g, words)
else:
    raise ValueError(kind)
