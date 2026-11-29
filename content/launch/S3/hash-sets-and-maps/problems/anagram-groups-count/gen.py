# Args: seed n mode. Prints one test: n, then the words, 20 per line.
# Modes:
#   small    - words of 1..3 letters from a..c (many anagrams; the brute checks these)
#   random   - about n / 6 letter sets of 1..10 letters; each word is a shuffle of one of them
#   distinct - every word has 10 letters and its own letter set: n groups of size 1
#   one      - every word is a shuffle of 1 letter set
#   trap     - all words have the same length and the same first letter, but few are anagrams
#   near     - letter sets that differ in 1 count only, like "aab" and "abb"
#   big      - 1 group of about n / 2 words, the rest in groups of 1 or 2
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
AZ = "abcdefghijklmnopqrstuvwxyz"


def shuffle(s):
    c = list(s)
    rng.shuffle(c)
    return "".join(c)


def letter_sets(k, lo, hi, letters=AZ):
    seen, res = set(), []
    while len(res) < k:
        s = "".join(sorted(rng.choice(letters) for _ in range(rng.randint(lo, hi))))
        if s not in seen:
            seen.add(s)
            res.append(s)
    return res


if mode == "small":
    text = ["".join(rng.choice("abc") for _ in range(rng.randint(1, 3))) for _ in range(n)]
elif mode == "distinct":
    text = [shuffle(s) for s in letter_sets(n, 10, 10)]
elif mode == "one":
    base = letter_sets(1, 10, 10)[0]
    text = [shuffle(base) for _ in range(n)]
elif mode == "trap":
    sets = letter_sets(max(1, n // 3), 9, 9, AZ[1:])
    text = ["a" + shuffle(rng.choice(sets)) for _ in range(n)]
elif mode == "near":
    sets = []
    for _ in range(max(1, n // 8)):
        L = rng.randint(2, 9)
        a, b = rng.sample(AZ, 2)
        k = rng.randint(1, L - 1)
        sets.append(a * k + b * (L - k))
        sets.append(a * (L - k) + b * k)
    text = [shuffle(rng.choice(sets)) for _ in range(n)]
elif mode == "big":
    sets = letter_sets(n, 1, 10)
    text = [shuffle(sets[0]) for _ in range(n // 2)]
    i = 1
    while len(text) < n:
        text.append(shuffle(sets[i]))
        if rng.random() < 0.3 and len(text) < n:
            text.append(shuffle(sets[i]))
        i += 1
    rng.shuffle(text)
else:
    sets = letter_sets(max(1, n // 6), 1, 10)
    weights = [1.0 / (i + 1) ** 0.5 for i in range(len(sets))]
    text = [shuffle(s) for s in rng.choices(sets, weights=weights, k=n)]
lines = [str(n)] + [" ".join(text[i:i + 20]) for i in range(0, n, 20)]
print("\n".join(lines))
