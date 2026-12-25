import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, c, k, r, size = A[1], A[2], A[3], A[4], A[5]
letters = "abcdefghijklmnopqrstuvwxyz"[:c]


def word(n):
    return "".join(rng.choice(letters) for _ in range(n))


words = []
tries = 0
while len(words) < k:
    tries += 1
    n = rng.randint(1, size) if kind != "full" else size
    w = word(n)
    if kind == "nested" and words and rng.random() < 0.7:
        # a longer word around, before or behind an old one
        old = rng.choice(words)
        w = rng.choice([word(1) + old, old + word(1), word(1) + old + word(1)])
    elif kind == "cut" and words and rng.random() < 0.6:
        old = rng.choice(words)
        a = rng.randint(0, len(old) - 1)
        w = old[a:] + word(rng.randint(0, 2))
    elif kind == "runs":
        w = letters[len(words) % c] * (n if tries < 50 else tries)
    elif kind == "block":
        # a long run, one other letter, a long run: all overlaps are long
        a = size // 2 - rng.randint(0, 9) - len(words)
        w = "a" * a + "b" + "a" * (size - 1 - a - rng.randint(0, 5))
    elif kind == "period":
        base = word(rng.randint(2, 3))
        w = (base * size)[: size - rng.randint(0, 3)]
    elif kind == "chain":
        w = "a" * (size - len(words))
    elif kind == "steps":
        w = letters[: len(words) + 1]
    if w not in words:
        words.append(w)
rng.shuffle(words)
print(c, k, r)
print(*words, sep="\n")
