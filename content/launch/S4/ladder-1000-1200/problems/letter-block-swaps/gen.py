# Args: seed q len m mode. Prints one test: q, then q pairs of lines s and t (letters a..z).
# s uses the first m letters. Every word has length len (or 1..len for "random"; "longer" adds 1); the args keep
# q * (len + 1) <= 2 * 10^5, so each of the 2 total lengths stays within the limit.
# Modes (for each case):
#   yes     - t is s with its letters renamed by a random shuffle of its own letters, then reordered: YES
#   newset  - t has the same counts as s, but 1 letter of s is renamed to a letter s does not use: NO
#   reshape - t uses the same letters and length, but 1 tile moves between 2 letters so the counts change: NO
#   random  - s and t both random, lengths 1..len each (mostly NO)
#   longer  - t is a YES-copy of s with 1 extra tile (different lengths): NO
#   mix     - each case picks yes, newset, reshape or longer at random
import random
import sys

args = sys.stdin.readline().split()
seed, q, ln, m = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
AL = "abcdefghijklmnopqrstuvwxyz"


def word(L):
    return "".join(rng.choice(AL[:m]) for _ in range(L))


def counts(w):
    c = {}
    for ch in w:
        c[ch] = c.get(ch, 0) + 1
    return c


def from_counts(c):
    tiles = []
    for ch, k in c.items():
        tiles.extend(ch * k)
    rng.shuffle(tiles)
    return "".join(tiles)


def yes_copy(s):
    c = counts(s)
    letters = list(c)
    perm = letters[:]
    rng.shuffle(perm)
    return from_counts({perm[i]: c[letters[i]] for i in range(len(letters))})


def one_case(kind):
    s = word(ln)
    c = counts(s)
    if kind == "newset" and len(c) == 26:
        kind = "reshape"  # every letter is on the board, so no new letter is left to rename to
    if kind == "newset":
        free = [ch for ch in AL if ch not in c]
        old = rng.choice(list(c))
        c[rng.choice(free)] = c.pop(old)
        return s, from_counts(c)
    if kind == "reshape":
        letters = list(c)
        for x in letters:
            for y in letters:
                if x != y and c[x] >= 2 and c[x] - 1 != c[y]:
                    d = dict(c)
                    d[x] -= 1
                    d[y] += 1
                    if sorted(d.values()) != sorted(c.values()):
                        return s, from_counts(d)
        return s, yes_copy(s)
    if kind == "longer":
        t = yes_copy(s)
        return s, t + rng.choice(t)
    return s, yes_copy(s)


print(q)
for _ in range(q):
    if mode == "random":
        s, t = word(rng.randint(1, ln)), word(rng.randint(1, ln))
    elif mode == "mix":
        s, t = one_case(rng.choice(["yes", "newset", "reshape", "longer"]))
    else:
        s, t = one_case(mode)
    print(s)
    print(t)
