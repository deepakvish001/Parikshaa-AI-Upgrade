# Args: seed n [mode]. Prints one test: one line of lowercase words with single spaces, at most n characters.
# Modes: random (default), pal (many palindromes, ties for the longest), none (no palindrome at all),
#        single (only one-letter words are palindromes), longtrap (the longest word is not a palindrome),
#        huge (one very long palindrome word among short words).
import random
import sys

args = sys.stdin.readline().split()
seed, n = map(int, args[:2])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
alpha = "abcdefghijklmnopqrstuvwxyz"


def pal(length, letters="abcdemnor"):
    half = "".join(rng.choice(letters) for _ in range(length // 2))
    mid = rng.choice(letters) if length % 2 else ""
    return half + mid + half[::-1]


def non_pal(lo, hi, letters="abcdemnor"):
    while True:
        w = "".join(rng.choice(letters) for _ in range(rng.randint(max(lo, 2), hi)))
        if w != w[::-1]:
            return w


def next_word():
    r = rng.random()
    if mode == "pal":
        return pal(rng.choice([3, 5, 5, 7, 7])) if r < 0.6 else non_pal(2, 7)
    if mode == "none":
        return non_pal(2, 9)
    if mode == "single":
        return rng.choice(alpha) if r < 0.3 else non_pal(2, 9)
    if mode == "longtrap":
        return pal(rng.randint(1, 6)) if r < 0.4 else non_pal(7, 12)
    if mode == "huge":
        return non_pal(2, 8) if r < 0.8 else pal(rng.randint(1, 6))
    if r < 0.3:
        return pal(rng.randint(1, 9), "abc")
    return "".join(rng.choice("abc") for _ in range(rng.randint(1, 9)))


words = []
size = -1
if mode == "huge":
    big = pal(min(100001, max(1, n // 2)), "ab")
    words.append(non_pal(2, 8))
    size = len(words[0])
    if size + 1 + len(big) <= n:
        words.append(big)
        size += 1 + len(big)
while True:
    w = next_word()
    if size + 1 + len(w) > n:
        break
    words.append(w)
    size += 1 + len(w)
if not words:
    words = [next_word()[: max(1, n)]]
print(" ".join(words))
