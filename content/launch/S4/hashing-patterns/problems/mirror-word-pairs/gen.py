# Args: seed n maxlen alpha mode. Prints one test: n, then the n words on 1 line.
# Words use the first `alpha` lowercase letters and have lengths 1..maxlen. The total length is
# kept at most 6 * 10^5 (the stated limit), so the tests with n = 2 * 10^5 use short words.
# mode:
#   rand   - random words (few mirror pairs unless alpha and maxlen are small)
#   mirror - a pool of base words; every slip is a base word or its reverse (many cross pairs)
#   pal    - a pool of palindromes; every slip is one of them (pairs among equal copies)
#   mixed  - a pool of base words, their reverses and palindromes
#   same   - every slip is the same 1-letter word (the largest answer, n(n-1)/2)
#   half   - the first half is "ab", the second half "ba", shuffled (n^2/4 pairs)
#   full   - random words of length exactly maxlen
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxlen, alpha = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "rand"
rng = random.Random(seed)
letters = "abcdefghijklmnopqrstuvwxyz"[:alpha]
TOTAL = 6 * 10**5


def word(length):
    return "".join(rng.choice(letters) for _ in range(length))


def palindrome(length):
    half = word((length + 1) // 2)
    return half + half[::-1][length % 2:]


if mode == "rand":
    words = [word(rng.randint(1, maxlen)) for _ in range(n)]
elif mode == "full":
    words = [word(maxlen) for _ in range(n)]
elif mode == "mirror":
    pool = [word(rng.randint(2, maxlen)) for _ in range(max(1, int(n ** 0.5)))]
    words = []
    for _ in range(n):
        b = rng.choice(pool)
        words.append(b if rng.random() < 0.5 else b[::-1])
elif mode == "pal":
    pool = [palindrome(rng.randint(1, maxlen)) for _ in range(max(1, int(n ** 0.5)))]
    words = [rng.choice(pool) for _ in range(n)]
elif mode == "mixed":
    k = max(1, int(n ** 0.5))
    pool = []
    for _ in range(k):
        b = word(rng.randint(1, maxlen))
        pool += [b, b[::-1], palindrome(rng.randint(1, maxlen))]
    words = [rng.choice(pool) for _ in range(n)]
elif mode == "same":
    words = ["a"] * n
elif mode == "half":
    words = ["ab"] * (n // 2) + ["ba"] * (n - n // 2)
    rng.shuffle(words)
else:
    raise SystemExit("unknown mode " + mode)

assert sum(map(len, words)) <= TOTAL, "total length over the limit"
sys.stdout.write(f"{n}\n" + " ".join(words) + "\n")
