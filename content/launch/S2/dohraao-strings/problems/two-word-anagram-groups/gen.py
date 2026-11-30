# Args: seed n [mode]. Prints one test: n, then n lowercase words of 1..20 letters, one per line.
# Modes: random (default, few anagrams), small (letters abc, short words, many anagrams), groups (shuffles of a few
#        base words), sums (same length and same letter sum but often not anagrams), same (one word n times),
#        distinct (no two words are anagrams).
import random
import sys

args = sys.stdin.readline().split()
seed, n = map(int, args[:2])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
alpha = "abcdefghijklmnopqrstuvwxyz"


def word(letters, lo, hi):
    return "".join(rng.choice(letters) for _ in range(rng.randint(lo, hi)))


def shuffled(w):
    x = list(w)
    rng.shuffle(x)
    return "".join(x)


words = []
if mode == "small":
    words = [word("abc", 1, 4) for _ in range(n)]
elif mode == "groups":
    bases = [word(alpha, 3, 20) for _ in range(rng.randint(3, 12))]
    words = [shuffled(rng.choice(bases)) for _ in range(n)]
elif mode == "sums":
    # Letters that trade places keep the sum: a+d = b+c, so ad and bc have the same length and sum.
    bases = [word("abcdefgh", 2, 6) for _ in range(8)]
    for _ in range(n):
        w = list(shuffled(rng.choice(bases)))
        if rng.random() < 0.6 and len(w) >= 2:
            i, j = rng.sample(range(len(w)), 2)
            a, b = ord(w[i]) - 97, ord(w[j]) - 97
            if a >= 1 and b <= 24:
                w[i], w[j] = chr(97 + a - 1), chr(97 + b + 1)
        words.append("".join(w))
elif mode == "same":
    w = word(alpha, 20, 20)
    words = [w] * n
elif mode == "distinct":
    seen = set()
    while len(words) < n:
        w = word(alpha, 5, 20)
        key = "".join(sorted(w))
        if key not in seen:
            seen.add(key)
            words.append(w)
else:
    words = [word(alpha, 1, 20) for _ in range(n)]
print("\n".join([str(n)] + words))
