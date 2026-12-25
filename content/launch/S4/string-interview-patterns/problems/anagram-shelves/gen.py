# Args: seed n mode lo hi alpha. Prints one test: "n", then 1 line with n words separated by single spaces.
# lo..hi is the word length range and alpha is how many letters ('a' onwards) the words use.
# mode (the words):
#   rand     - every word random: length lo..hi over the first alpha letters
#   classes  - about n / 6 random base words; every word is a random shuffle of one of them, so the groups are big
#   repeat   - like classes, but half the words are exact copies of an earlier word (repeats must stay)
#   distinct - every word has length lo, random over alpha letters: almost every word is its own group
#              (the most groups: the slow "compare with every group" idea does about n * n / 2 checks)
#   one      - every word is a shuffle of 1 base word: a single group holding all n words
#   same     - every word is the same word: 1 group, n copies
#   counts   - words over 'a' and 'b' only with the same letter set but different counts (aab, abb, ...):
#              a key made of the set of letters merges groups that must stay apart
#   prefix   - words like a, aa, ab, b, ba, aab: group order depends on a word being a prefix of another
#   sum      - words with the same length and the same sum of letter codes but other letters (ad and bc):
#              a key made of a sum or a weak hash merges groups that must stay apart
#   order    - groups whose first input word is not their smallest word, and groups seen in an order that is not
#              the sorted order of their first words (catches printing in input order)
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "rand"
lo = int(args[3]) if len(args) > 3 else 1
hi = int(args[4]) if len(args) > 4 else 8
alpha = int(args[5]) if len(args) > 5 else 26
rng = random.Random(seed)
letters = "abcdefghijklmnopqrstuvwxyz"[:alpha]


def word(length):
    return "".join(rng.choice(letters) for _ in range(length))


def shuffle(w):
    c = list(w)
    rng.shuffle(c)
    return "".join(c)


if mode == "rand":
    words = [word(rng.randint(lo, hi)) for _ in range(n)]
elif mode in ("classes", "repeat"):
    bases = [word(rng.randint(lo, hi)) for _ in range(max(1, n // 6))]
    words = []
    for i in range(n):
        if mode == "repeat" and words and rng.random() < 0.5:
            words.append(rng.choice(words))
        else:
            words.append(shuffle(rng.choice(bases)))
elif mode == "distinct":
    words = [word(lo) for _ in range(n)]
elif mode == "one":
    base = word(rng.randint(lo, hi))
    words = [shuffle(base) for _ in range(n)]
elif mode == "same":
    w = word(rng.randint(lo, hi))
    words = [w] * n
elif mode == "counts":
    words = []
    for _ in range(n):
        length = rng.randint(max(2, lo), max(2, hi))
        k = rng.randint(1, length - 1)
        words.append(shuffle("a" * k + "b" * (length - k)))
elif mode == "sum":
    bases = [word(lo) for _ in range(5)]
    words = []
    for _ in range(n):
        c = [ord(x) - 97 for x in rng.choice(bases)]
        for _ in range(rng.randint(0, 2)):
            i, j = rng.sample(range(len(c)), 2)
            if c[i] < alpha - 1 and c[j] > 0:
                c[i] += 1
                c[j] -= 1
        words.append("".join(letters[x] for x in c))
elif mode == "prefix":
    words = [word(rng.randint(lo, hi)) for _ in range(n)]
elif mode == "order":
    bases = [word(rng.randint(lo, hi)) for _ in range(max(1, n // 4))]
    bases.sort(reverse=True)
    words = []
    for b in bases:
        k = rng.randint(1, 6)
        group = [shuffle(b) for _ in range(k)]
        group.sort(reverse=True)
        words.extend(group)
    words = words[:n]
    n = len(words)
else:
    raise SystemExit("unknown mode " + mode)

sys.stdout.write(f"{n}\n" + " ".join(words) + "\n")
