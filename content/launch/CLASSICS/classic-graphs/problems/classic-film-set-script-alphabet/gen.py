import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, size, kind = A[1], A[2], A[3], A[4]
abc = "abcdefghijklmnopqrstuvwxyz"
pool = rng.sample(abc, k)
if kind == "usual":
    pool = sorted(pool)
elif kind == "backwards":
    pool = sorted(pool, reverse=True)
rank = {c: i for i, c in enumerate(pool)}


def key(word):
    return [rank[c] for c in word]


def word(length):
    return "".join(rng.choice(pool) for _ in range(length))


if kind == "common":
    head = pool[0] * (size - 4)
    words = [head + word(4) for _ in range(n)]
elif kind == "few":
    base = [word(rng.randint(1, size)) for _ in range(3)]
    words = [rng.choice(base) for _ in range(n)]
elif kind == "stairs":
    words = [word(rng.randint(1, size)) for _ in range(n // 2)]
    words += [w[: rng.randint(1, len(w))] for w in words]
    words += [word(1) for _ in range(n - len(words))]
else:
    words = [word(rng.randint(1, size)) for _ in range(n)]
if kind != "shuffled":
    words.sort(key=key)
if kind == "swapped" and n > 1:
    i = rng.randrange(n - 1)
    words[i], words[i + 1] = words[i + 1], words[i]
if kind == "prefix":
    i = rng.randrange(n - 1)
    w = words[i + 1][: size - 1]
    words[i] = w + rng.choice(pool)
    words[i + 1] = w
if kind == "lastbad":
    words[-1] = words[0]
print(len(words))
for w in words:
    print(w)
