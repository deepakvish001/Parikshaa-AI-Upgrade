import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
letters = "abcdefghijklmnopqrstuvwxyz"
words = []
if kind == "big":
    size = 200000 // n
    for i in range(n):
        half = letters[:13] if i % 2 else letters[13:]
        pool = rng.sample(half, rng.randint(1, 4))
        words.append("".join(rng.choice(pool) for _ in range(rng.randint(1, size))))
elif kind == "full":
    size = 200000 // n
    for i in range(n):
        half = letters[:13] if i % 2 else letters[13:]
        words.append("".join(rng.choice(half) for _ in range(size)))
elif kind == "none":
    size = 200000 // n if n > 100 else 6
    for i in range(n):
        words.append("z" + "".join(rng.choice("abc") for _ in range(rng.randint(0, size - 1))))
else:
    for i in range(n):
        if kind == "greedy" and i == 0:
            words.append("abcdef" * 3)
        elif kind == "greedy":
            words.append("".join(rng.choice("ab" if i % 2 else "gh") for _ in range(rng.randint(5, 9))))
        elif kind == "repeat":
            words.append(rng.choice("abcde") * rng.randint(1, 9))
        else:
            words.append("".join(rng.choice("abcdefgh") for _ in range(rng.randint(1, 4 if kind == "short" else 8))))
rng.shuffle(words)
print(n)
for w in words:
    print(w)
