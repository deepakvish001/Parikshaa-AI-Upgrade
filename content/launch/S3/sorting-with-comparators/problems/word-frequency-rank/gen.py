# Args: seed n mode. Prints one test: n, then the words, 20 per line.
# Modes:
#   small    - words of 1..2 letters from a..c (many repeats; the brute checks these)
#   random   - a vocabulary of about n / 20 words; some words far more common than others
#   ties     - every distinct word appears the same number of times, in shuffled order
#   distinct - every word appears once
#   prefix   - the words are the prefixes of a few long words ("ka", "kab", "kabi", ...)
#   alt      - 2 to 4 words taking turns, so equal words are almost never next to each other
#   allsame  - 1 word, n times
import random
import string
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)


def word(lo, hi, letters=string.ascii_lowercase):
    return "".join(rng.choice(letters) for _ in range(rng.randint(lo, hi)))


def vocab(k, lo=1, hi=10):
    seen, res = set(), []
    while len(res) < k:
        w = word(lo, hi)
        if w not in seen:
            seen.add(w)
            res.append(w)
    return res


if mode == "small":
    text = [word(1, 2, "abc") for _ in range(n)]
elif mode == "ties":
    k = max(1, min(n, rng.choice([2, 3, 5, 10, 50])))
    while n % k:
        k -= 1
    v = vocab(k)
    text = v * (n // k)
    rng.shuffle(text)
elif mode == "distinct":
    text = vocab(n)
elif mode == "prefix":
    roots = vocab(max(1, n // 200 + 1), 10, 10)
    pool = [r[:m] for r in roots for m in range(1, 11)]
    text = [rng.choice(pool) for _ in range(n)]
elif mode == "alt":
    v = vocab(rng.randint(2, 4), 1, 4)
    text = [v[i % len(v)] for i in range(n)]
elif mode == "allsame":
    text = [word(1, 10)] * n
else:
    v = vocab(max(1, n // 20))
    weights = [1.0 / (i + 1) for i in range(len(v))]
    text = rng.choices(v, weights=weights, k=n)
lines = [str(n)] + [" ".join(text[i:i + 20]) for i in range(0, n, 20)]
print("\n".join(lines))
