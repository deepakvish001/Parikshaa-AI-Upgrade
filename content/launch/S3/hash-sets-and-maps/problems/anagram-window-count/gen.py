# Args: seed n m mode [k]. Prints one test: the strip s (length n) and the word p (length m).
# Modes:
#   random   - s and p from the first k letters (default 3): many windows are jumbles by chance
#   planted  - s from the first k letters (default 26), with jumbles of p written over it at
#              random places, so there are some matches
#   same     - s is all 'a' and p is m times 'a': every window matches
#   cycle    - s repeats p again and again, so every window is a rotation of p: all match
#   sumtrap  - p is m times 'b' and s mixes 'a', 'b' and 'c' so that many windows have the same
#              letter sum as p without being jumbles of it
#   whole    - p is a shuffle of the whole of s (m is ignored): exactly 1 window
#   long     - p is longer than s: no window at all
import random
import sys

args = sys.stdin.readline().split()
seed, n, m = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
k = int(args[4]) if len(args) > 4 else 0
rng = random.Random(seed)
letters = "abcdefghijklmnopqrstuvwxyz"


def word(length, alphabet):
    return [rng.choice(alphabet) for _ in range(length)]


if mode == "random":
    al = letters[:k or 3]
    s, p = word(n, al), word(m, al)
elif mode == "planted":
    al = letters[:k or 26]
    s, p = word(n, al), word(m, al)
    times = rng.randint(1, max(1, min(20, n // max(1, m))))
    for _ in range(times):
        at = rng.randint(0, n - m)
        jumble = p[:]
        rng.shuffle(jumble)
        s[at:at + m] = jumble
elif mode == "same":
    s, p = ["a"] * n, ["a"] * m
elif mode == "cycle":
    p = word(m, letters[:k or 26])
    s = [p[i % m] for i in range(n)]
elif mode == "sumtrap":
    p = ["b"] * m
    s = []
    while len(s) < n:
        s += rng.choice([["a", "c"], ["c", "a"], ["b", "b"], ["b"], ["a", "b", "c"]])
    s = s[:n]
elif mode == "whole":
    s = word(n, letters[:k or 26])
    p = s[:]
    rng.shuffle(p)
elif mode == "long":
    s = word(n, letters[:k or 2])
    p = word(m, letters[:k or 2])
print("".join(s))
print("".join(p))
