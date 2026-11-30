# Args: seed t lo hi [k] [mode]. Prints one test: t, then t lines "word c".
# Each word has length lo..hi and uses the first k letters of the alphabet in both cases (default k = 3,
# so a word mixes a, b, c, A, B, C). The letter c is one of those 2k letters.
# Modes: random (default); last (the word ends with c); flip (c is the other case of the word's
# most common letter, so a case-blind count is far off); absent (c does not appear in the word).
import random
import string
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
k = int(args[4]) if len(args) > 4 else 3
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)
abc = string.ascii_lowercase[:k] + string.ascii_uppercase[:k]
lines = [str(t)]
for _ in range(t):
    n = rng.randint(lo, hi)
    w = [rng.choice(abc) for _ in range(n)]
    c = rng.choice(abc)
    if mode == "last":
        w[-1] = c
    elif mode == "flip":
        top = max(set(w), key=w.count)
        c = top.swapcase()
    elif mode == "absent":
        c = rng.choice(abc)
        others = [x for x in abc if x != c]
        w = [rng.choice(others) for _ in range(n)]
    lines.append("".join(w) + " " + c)
print("\n".join(lines))
