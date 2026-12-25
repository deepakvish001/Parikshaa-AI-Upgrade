import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, maxlen, kind = A[1], A[2], A[3]
words = []
seen = set()
total = 0


def add(w):
    global total
    if 1 <= len(w) <= 60 and w not in seen and len(words) < 10000 and total + len(w) <= 100000:
        seen.add(w)
        words.append(w)
        total += len(w)


def rnd(letters, lo, hi):
    return "".join(rng.choice(letters) for _ in range(rng.randint(lo, hi)))


if kind in ("two", "three", "mixed"):
    letters = {"two": "ab", "three": "abc", "mixed": "abcdefgh"}[kind]
    top = 3 if maxlen <= 12 else 6
    base = []
    for _ in range(max(2, n // 3)):
        w = rnd(letters, 1 if kind != "mixed" else 2, top)
        base.append(w)
        add(w)
    for _ in range(n * 4):
        if len(words) >= n:
            break
        w = "".join(rng.choice(base) for _ in range(rng.randint(2, 4 if maxlen <= 12 else 8)))
        if rng.random() < 0.3:
            i = rng.randrange(len(w))
            w = w[:i] + rng.choice(letters + "z") + w[i + 1:]
        if len(w) <= maxlen:
            add(w)
elif kind == "trap":
    letters = "abcdefghij" if maxlen > 12 else "abc"
    for _ in range(n * 3):
        if len(words) >= n:
            break
        x, y, z = rnd(letters, 1, 3), rnd(letters, 1, 2), rnd(letters, 1, 3)
        for w in (x, x + y, y + z, x + y + z, z + x + y):
            if len(words) < n:
                add(w)
elif kind == "none":
    for _ in range(n * 3):
        if len(words) >= n:
            break
        add(rnd("abcdefgh", maxlen, maxlen))
elif kind == "chain":
    for i in range(1, min(n, maxlen) + 1):
        add("a" * i)
elif kind == "ladder":
    for i in range(1, maxlen + 1):
        add("a" * i)
    for i in range(60 - 1 - A[0] % 5, 30, -1):
        add("a" * i + "b")
elif kind == "long":
    for w in ("a", "b", "ab", "ba", "aab"):
        add(w)
    while total + 60 <= 100000 and len(words) < n:
        w = rnd("ab", 59, 59)
        add(w + ("c" if rng.random() < 0.5 else "a"))
rng.shuffle(words)
print(len(words))
for w in words:
    print(w)
