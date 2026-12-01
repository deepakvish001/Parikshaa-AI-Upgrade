# Args: seed t minlen maxlen [mode] [alpha]. Prints one test: t lines, each with two words a and b.
# Modes: anagram (b is a shuffled), near (anagram with one letter of b changed), extra (b = shuffled a plus
#        1..3 extra letters, sometimes swapped so a is the longer one), samelet (same letters, same length,
#        different counts), sumtrap (same length and same sum of letter codes, but not anagrams),
#        random (two independent words), disjoint (a uses the first half of the alphabet, b the second half,
#        lengths chosen separately), mix (each line picks one of these; default).
# alpha: how many letters of the alphabet to use (default 26).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "mix"
alpha = int(args[5]) if len(args) > 5 else 26
rng = random.Random(seed)
ABC = "abcdefghijklmnopqrstuvwxyz"[:alpha]


def word(n):
    return "".join(rng.choice(ABC) for _ in range(n))


def shuffled(w):
    x = list(w)
    rng.shuffle(x)
    return "".join(x)


def make(m, n):
    a = word(n)
    if m == "anagram":
        return a, shuffled(a)
    if m == "near":
        b = list(shuffled(a))
        k = rng.randrange(n)
        b[k] = ABC[(ABC.index(b[k]) + rng.randint(1, len(ABC) - 1)) % len(ABC)] if len(ABC) > 1 else b[k]
        return a, "".join(b)
    if m == "extra":
        b = shuffled(a + word(rng.randint(1, 3)))
        return (a, b) if rng.random() < 0.6 else (b, a)
    if m == "samelet":
        if n < 3 or len(ABC) < 2:
            return a, shuffled(a)
        x, y = rng.sample(ABC, 2)
        p = rng.randint(1, n - 2)
        return shuffled(x * p + y * (n - p)), shuffled(x * (p + 1) + y * (n - p - 1))
    if m == "sumtrap":
        if n < 2:
            return a, shuffled(a)
        b = list(a)
        i, j = rng.sample(range(n), 2)
        if b[i] < "z" and b[j] > "a":
            b[i] = chr(ord(b[i]) + 1)
            b[j] = chr(ord(b[j]) - 1)
        return a, shuffled("".join(b))
    if m == "disjoint" and len(ABC) >= 2:
        half = len(ABC) // 2
        a = "".join(rng.choice(ABC[:half]) for _ in range(n))
        b = "".join(rng.choice(ABC[half:]) for _ in range(rng.randint(lo, hi)))
        return a, b
    return a, word(n if rng.random() < 0.7 else rng.randint(lo, hi))


lines = [str(t)]
for _ in range(t):
    n = rng.randint(lo, hi)
    m = rng.choice(["anagram", "near", "extra", "samelet", "random", "random", "disjoint"]) if mode == "mix" else mode
    a, b = make(m, n)
    lines.append(a + " " + b)
print("\n".join(lines))
