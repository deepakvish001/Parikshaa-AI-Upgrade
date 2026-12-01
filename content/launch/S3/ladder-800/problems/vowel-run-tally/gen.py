# Args: seed t mode. Prints one test: t, then t words of lowercase letters, 1 per line.
# Modes:
#   small  - words of 1 to 10 letters, about half of them vowels (the brute checks it)
#   chain  - every word starts and ends with a vowel, so a run counter that is not set
#            back to 0 runs on from 1 word into the next
#   shrink - the longest block gets shorter from word to word (breaks a best that is
#            never set back)
#   mix    - random lengths, 2 * 10^5 letters in all, vowel share from 10% to 90%
#   big    - 1 word of 2 * 10^5 letters
#   allv   - only vowels
#   nov    - no vowels at all (answer 0 0)
#   one    - every word has 1 letter
import random
import sys

args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "small"
rng = random.Random(seed)
V = "aeiou"
C = "bcdfghjklmnpqrstvwxyz"
TOTAL = 200000


def word(n, p):
    return "".join(rng.choice(V) if rng.random() < p else rng.choice(C) for _ in range(n))


words = []
each = max(1, TOTAL // t)
for k in range(t):
    if mode == "small":
        words.append(word(rng.randint(1, 10), rng.choice([0.3, 0.5, 0.7])))
    elif mode == "chain":
        n = rng.randint(1, max(1, min(each, 30)))
        w = list(word(n, 0.5))
        w[0] = rng.choice(V)
        w[-1] = rng.choice(V)
        words.append("".join(w))
    elif mode == "shrink":
        L = max(1, (t - k) * 3 // 2)
        n = max(L + 2, min(each, L + 20))
        w = list(word(n, 0.3))
        for i in range(len(w)):
            if w[i] in V and rng.random() < 0.7:
                w[i] = rng.choice(C)
        start = rng.randint(0, n - L)
        for i in range(start, start + L):
            w[i] = rng.choice(V)
        if start > 0:
            w[start - 1] = rng.choice(C)
        if start + L < n:
            w[start + L] = rng.choice(C)
        words.append("".join(w))
    elif mode == "big":
        words.append(word(each, rng.choice([0.5, 0.8])))
    elif mode == "allv":
        words.append("".join(rng.choice(V) for _ in range(rng.randint(1, each))))
    elif mode == "nov":
        words.append("".join(rng.choice(C) for _ in range(rng.randint(1, each))))
    elif mode == "one":
        words.append(rng.choice(V + C))
    else:  # mix
        words.append(word(rng.randint(1, each), rng.choice([0.1, 0.4, 0.6, 0.9])))
print(t)
print("\n".join(words))
