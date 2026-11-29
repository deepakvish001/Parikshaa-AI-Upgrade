# Args: seed t minlen maxlen [mode] [alpha]. Prints one test: t words of small letters.
# Modes: random (default), pal (palindromes), nearpal (a palindrome with one letter changed, not in the
#        middle), firstlast (first letter = last letter, but not a palindrome), mix (each word picks one).
# alpha: how many letters of the alphabet to use (default 26; small alpha makes more matches).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
alpha = int(args[5]) if len(args) > 5 else 26
rng = random.Random(seed)
ABC = "abcdefghijklmnopqrstuvwxyz"[:alpha]


def rand_word(n):
    return "".join(rng.choice(ABC) for _ in range(n))


def pal(n):
    half = rand_word(n // 2)
    mid = rng.choice(ABC) if n % 2 else ""
    return half + mid + half[::-1]


def other(c):
    return ABC[(ABC.index(c) + 1) % len(ABC)] if len(ABC) > 1 else "z"


def nearpal(n):
    if n < 2:
        return rand_word(n)
    w = list(pal(n))
    k = rng.randrange(n // 2)
    w[k] = other(w[k])
    return "".join(w)


def firstlast(n):
    if n < 4:
        return nearpal(n)
    w = list(pal(n))
    k = rng.randrange(1, n // 2)
    w[k] = other(w[k])
    return "".join(w)


lines = [str(t)]
for _ in range(t):
    n = rng.randint(lo, hi)
    m = rng.choice(["random", "pal", "nearpal", "firstlast"]) if mode == "mix" else mode
    if m == "pal":
        w = pal(n)
    elif m == "nearpal":
        w = nearpal(n)
    elif m == "firstlast":
        w = firstlast(n)
    else:
        w = rand_word(n)
    lines.append(w)
print("\n".join(lines))
