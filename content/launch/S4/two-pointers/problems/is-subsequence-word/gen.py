# Args: seed t slen plen alpha mode. Prints one test file: "t", then t pairs of lines (sign s, word p).
# With t = 1 the lengths are exactly slen and plen; with t > 1 each pair gets random lengths
# 1..slen and 1..plen. Letters come from the first `alpha` letters of a..z. The totals must stay
# within the statement (sum of |s| <= 3 * 10^5, sum of |p| <= 3 * 10^5); the validator checks it.
# Modes (for each pair):
#   sub      - p is a random subsequence of s (answer YES), length min(plen, |s|)
#   near     - a subsequence of s with 1 letter changed or 1 letter added at a random place
#   anagram  - a subsequence of s shuffled, so every letter count fits but the order usually fails
#   random   - p is random letters
#   repeat   - s is |s| copies of 'a', p is |p| copies of 'a' (YES only if |p| <= |s|)
#   same     - p is a copy of s
#   mixed    - each pair picks one of sub, near, anagram, random at random
import random
import sys

args = sys.stdin.readline().split()
seed, t, slen, plen, alpha = int(args[0]), int(args[1]), int(args[2]), int(args[3]), int(args[4])
mode = args[5] if len(args) > 5 else "mixed"
rng = random.Random(seed)
letters = "abcdefghijklmnopqrstuvwxyz"[:alpha]


def word(k):
    return "".join(rng.choice(letters) for _ in range(k))


def subseq(s, k):
    k = max(1, min(k, len(s)))
    idx = sorted(rng.sample(range(len(s)), k))
    return "".join(s[i] for i in idx)


def make(md, ls, lp):
    if md == "repeat":
        return "a" * ls, "a" * lp
    s = word(ls)
    if md == "same":
        return s, s
    if md == "sub":
        return s, subseq(s, lp)
    if md == "near":
        p = list(subseq(s, lp))
        k = rng.randrange(len(p) + 1)
        if rng.random() < 0.5 and k < len(p):
            p[k] = rng.choice(letters)
        else:
            p.insert(k, rng.choice(letters))
        return s, "".join(p)
    if md == "anagram":
        p = list(subseq(s, lp))
        rng.shuffle(p)
        return s, "".join(p)
    return s, word(lp)


out = [str(t)]
for _ in range(t):
    ls = slen if t == 1 else rng.randint(1, slen)
    lp = plen if t == 1 else rng.randint(1, plen)
    md = mode if mode != "mixed" else rng.choice(["sub", "near", "anagram", "random"])
    s, p = make(md, ls, lp)
    out.append(s)
    out.append(p)
print("\n".join(out))
