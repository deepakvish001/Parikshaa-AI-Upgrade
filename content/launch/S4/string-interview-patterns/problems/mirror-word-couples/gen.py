# Args: seed n mode A lo hi [e]. Prints one test: "n", then n lines, one word per line (a blank line is the
# empty word). Words use the first A letters (1..26); a word's length is random in lo..hi (0 <= lo <= hi <= 200).
# e (default 0) is the chance, in percent, that a word is replaced by the empty word.
# mode:
#   rand   - every word random
#   same   - every word is the same random word of length hi (all words 1 letter 'a' when hi = 1)
#   plant  - a pool of about n / 4 base words; each word is a base b, its reverse, b + a mirror word,
#            a mirror word + the reverse of b, or a mirror word alone: many couples of every kind
#   pals   - every word a random mirror word
#   empty  - every word empty
# The total length of all words must stay at most 2 * 10^5; the generator stops with an error otherwise.
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2]
A = int(args[3])
lo, hi = int(args[4]), int(args[5])
e = int(args[6]) if len(args) > 6 else 0
rng = random.Random(seed)
pool = "abcdefghijklmnopqrstuvwxyz"[:A]


def rand_word(m):
    return "".join(rng.choice(pool) for _ in range(m))


def rand_pal(m):
    half = rand_word(m // 2)
    mid = rand_word(m % 2)
    return half + mid + half[::-1]


words = []
if mode == "rand":
    words = [rand_word(rng.randint(lo, hi)) for _ in range(n)]
elif mode == "same":
    w = rand_word(hi)
    words = [w] * n
elif mode == "pals":
    words = [rand_pal(rng.randint(lo, hi)) for _ in range(n)]
elif mode == "plant":
    bases = [rand_word(rng.randint(max(lo, 1), max(hi // 2, 1))) for _ in range(max(1, n // 4))]
    for _ in range(n):
        b = rng.choice(bases)
        room = max(0, hi - len(b))
        kind = rng.randint(0, 4)
        if kind == 0:
            w = b
        elif kind == 1:
            w = b[::-1]
        elif kind == 2:
            w = b + rand_pal(rng.randint(0, room))
        elif kind == 3:
            w = rand_pal(rng.randint(0, room)) + b[::-1]
        else:
            w = rand_pal(rng.randint(lo, hi))
        words.append(w[:hi])
elif mode == "empty":
    words = [""] * n
else:
    raise SystemExit("unknown mode " + mode)

if e:
    words = ["" if rng.randint(1, 100) <= e else w for w in words]
if sum(len(w) for w in words) > 200000:
    raise SystemExit("total length over 2 * 10^5")
sys.stdout.write(f"{n}\n" + "".join(w + "\n" for w in words))
