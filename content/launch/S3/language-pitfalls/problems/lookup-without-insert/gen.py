# Args: seed n q k mode. Prints one test: "n q k", n lines "word points", then q lines "word".
# k = 0 in the args means k = n (the whole ranking is printed).
# Modes:
#   small   - words of 1 to 3 letters from a, b, c (many repeated queries; the brute checks these)
#   random  - words of 1 to 8 letters, points from -10^6 to 10^6 (never 0), half the queries unknown
#   ties    - points from only 4 values (all past 127), so the ranking leans on the alphabet
#   neg     - most points are negative and most queries unknown: a phantom 0 would rank high
#   known   - every query is a dictionary word (an inserting lookup changes nothing here)
#   repeat  - the same few unknown words are asked again and again
import random
import sys

args = sys.stdin.readline().split()
seed, n, q, k = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
if k == 0:
    k = n
letters = "abc" if mode == "small" else "abcdefghijklmnopqrstuvwxyz"
maxlen = 3 if mode == "small" else 8


def word():
    return "".join(rng.choice(letters) for _ in range(rng.randint(1, maxlen)))


words = set()
while len(words) < n:
    words.add(word())
words = sorted(words)
rng.shuffle(words)
tie_vals = [rng.choice([1, -1]) * rng.randint(128, 10**6) for _ in range(4)]


def points():
    if mode == "ties":
        return rng.choice(tie_vals)
    if mode == "small":
        return rng.choice([-3, -2, -1, 1, 2, 3])
    if mode == "neg":
        v = rng.randint(1, 10**6)
        return -v if rng.random() < 0.85 else v
    v = rng.randint(1, 10**6)
    return v if rng.random() < 0.5 else -v


wset = set(words)
unknown_pool = []
tries = 0
while len(unknown_pool) < (5 if mode == "repeat" else 200) and tries < 100000:
    tries += 1
    w = word()
    if w not in wset:
        unknown_pool.append(w)
share = {"known": 0.0, "neg": 0.8, "repeat": 0.7, "small": 0.4}.get(mode, 0.5)
lines = [f"{n} {q} {k}"]
lines += [f"{w} {points()}" for w in words]
for _ in range(q):
    if unknown_pool and rng.random() < share:
        lines.append(rng.choice(unknown_pool))
    else:
        lines.append(rng.choice(words))
print("\n".join(lines))
