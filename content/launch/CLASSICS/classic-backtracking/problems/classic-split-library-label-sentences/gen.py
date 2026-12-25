import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]


def ways(s, words):
    n = len(s)
    f = [0] * (n + 1)
    f[n] = 1
    for i in range(n - 1, -1, -1):
        f[i] = sum(f[i + len(w)] for w in words if s.startswith(w, i))
    return f[0]


def word(letters, lo, hi):
    return "".join(rng.choice(letters) for _ in range(rng.randint(lo, hi)))


def show(s, words):
    print(s)
    print(len(words))
    for w in words:
        print(w)


if kind in ("wall", "gap", "late"):
    n = int(A[2])
    longest = int(A[3])
    words = ["a" * k for k in range(1, longest + 1)]
    if kind == "wall":
        s = "a" * (n - 1) + "b"
        words += ["ba", "bb"]
    elif kind == "gap":
        s = "a" * (n // 2 + 8) + "c" + "a" * (n - n // 2 - 9)
        words += ["cb", "bc"]
    else:
        s = "a" * (n - 2) + "bc"
        words += ["ab", "c" + "a"]
    rng.shuffle(words)
    show(s, words)
elif kind == "large":
    letters = "abc"[:int(A[2])]
    top, count = int(A[3]), int(A[4])
    s = ""
    words = []
    while len(s) < 60:
        piece = word(letters, 2, top)
        s += piece
        words.append(piece)
    s = s[:60]
    words = list(dict.fromkeys(words))
    have = set(words)
    for turn in range(20 * count):
        if len(words) >= count:
            break
        if turn % 2:
            i = rng.randrange(60)
            new = s[i:i + rng.randint(1, top)]
        else:
            new = word(letters, 1, top)
        if new in have:
            continue
        if new in s and ways(s, words + [new]) > 4000:
            continue
        words.append(new)
        have.add(new)
    rng.shuffle(words)
    show(s, words)
else:
    while True:
        if kind == "small":
            letters = "ab"
            words = list(dict.fromkeys(word(letters, 1, 3) for _ in range(rng.randint(2, 6))))
            s = word(letters, 1, 12)
        elif kind == "built":
            letters = "abc"
            words = list(dict.fromkeys(word(letters, 1, 4) for _ in range(rng.randint(3, 8))))
            s = ""
            while len(s) < rng.randint(3, 14):
                s += rng.choice(words)
        else:
            words = list(dict.fromkeys(word("ab", 1, 3) for _ in range(rng.randint(2, 6))))
            s = ""
            while len(s) < rng.randint(3, 10):
                s += rng.choice(words)
            s += rng.choice(["c", "abba", "b"])
        total = ways(s, words)
        if len(s) <= 60 and total <= 4000:
            break
    show(s, words)
