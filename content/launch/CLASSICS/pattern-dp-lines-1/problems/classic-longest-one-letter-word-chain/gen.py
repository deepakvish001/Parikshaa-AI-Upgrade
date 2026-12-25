import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
abc = "abcdefghijklmnopqrstuvwxyz"


def word(size, letters):
    return "".join(rng.choice(letters) for _ in range(size))


def grow(w, letters):
    at = rng.randint(0, len(w))
    return w[:at] + rng.choice(letters) + w[at:]


words = []
if kind in ("two", "three", "abc"):
    letters = {"two": "ab", "three": "xyz", "abc": abc}[kind]
    top = 4 if kind != "abc" else 3
    words = [word(rng.randint(1, top), letters) for _ in range(n)]
elif kind in ("chains", "long"):
    letters = abc if kind == "long" else "abcd"
    while len(words) < n:
        w = word(1, letters)
        goal = rng.randint(2, 16 if kind == "long" else 7)
        while len(w) <= goal and len(words) < n:
            words.append(w)
            if len(w) == 16:
                break
            w = grow(w, letters)
elif kind == "anagram":
    while len(words) < n:
        w = word(1, "abcde")
        while len(w) <= 6 and len(words) < n:
            letters = list(w)
            rng.shuffle(letters)
            words.append("".join(letters))
            w = grow(w, "abcde")
elif kind == "same":
    w = word(3, abc)
    words = [w] * n
elif kind == "level":
    words = [word(7, abc) for _ in range(n)]
elif kind == "pairs":
    words = [word(8 if i % 2 else 9, abc) for i in range(n)]
    w = word(1, abc)
    for _ in range(min(n, 12)):
        words[rng.randrange(n)] = w
        w = grow(w, abc)
elif kind == "dense":
    words = [word(rng.randint(1, 14), "ab") for _ in range(n)]
else:
    w = word(1, abc)
    while len(w) <= 16 and len(words) < n:
        words.append(w)
        if len(w) == 16:
            break
        w = grow(w, abc)
    words += [word(16, abc) for _ in range(n - len(words))]
rng.shuffle(words)
print(len(words))
print(*words)
