import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, m, total = A[1], A[2], A[3]
letters = "abcdefghijklmnopqrstuvwxyz"
words = []
seen = set()
def add(w):
    if w and w not in seen and sum(map(len, words)) + len(w) <= total:
        seen.add(w)
        words.append(w)
        return True
    return False
if kind == "nest":
    size = 1
    while add("a" * size):
        size += 1
    s = "a" * m
    rng.shuffle(words)
elif kind == "nestb":
    size = 1
    while add("a" * size + "b"):
        size += 1
    block = "a" * (size - 1) + "b"
    s = (block * (m // len(block) + 1))[:m]
elif kind == "long":
    add("a" * (total // 2))
    add("a" * (total // 4) + "b")
    add("b")
    add("a")
    s = "".join("b" if rng.randrange(m // 3 + 2) == 0 else "a" for _ in range(m))
else:
    sigma = letters[: {"two": 2, "three": 3, "all": 26, "one": 1, "cut": 3}[kind]]
    s = "".join(rng.choice(sigma) for _ in range(m))
    used = 0
    tries = 0
    want = total
    while tries < 4 * total and used < want:
        tries += 1
        size = rng.randint(1, max(1, min(12 if total > 100 else 5, total - used)))
        if kind == "cut" or rng.random() < 0.6:
            at = rng.randrange(max(1, len(s) - size + 1))
            w = s[at:at + size]
        else:
            w = "".join(rng.choice(sigma) for _ in range(size))
        if used + len(w) <= total and w not in seen:
            seen.add(w)
            words.append(w)
            used += len(w)
if not words:
    words = ["a"]
print(s)
print(len(words))
print("\n".join(words))
