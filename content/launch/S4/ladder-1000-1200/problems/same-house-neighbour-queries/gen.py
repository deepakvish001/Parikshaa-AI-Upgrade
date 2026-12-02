# Args: seed n q alpha smode qmode. Prints one test: the line of house letters, q, then q questions.
# Size note: the statement allows n and q up to 10^5, but 10^5 questions of about 13 bytes would
# pass the 900 KB test cap. So the tests with n = 10^5 use q up to 6 * 10^4.
# smode (the line of letters; alpha = how many different houses, from the start of a..z):
#   random - every letter uniform among the first alpha letters
#   runs   - blocks of the same letter, of random length 1..10
#   alt    - no 2 neighbours match (a b a b ... or a b c a b c ...)
#   same   - every student in house a
# qmode (the questions):
#   random - l <= r uniform
#   long   - l in 1..5, r in n - 4..n (long ranges)
#   point  - l = r (an answer of 0)
#   short  - r - l is 0 or 1
#   edges  - l = 1 or r = n
import random
import sys

args = sys.stdin.readline().split()
seed, n, q, alpha = (int(x) for x in args[:4])
smode = args[4] if len(args) > 4 else "random"
qmode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)
letters = "abcdefghijklmnopqrstuvwxyz"[:max(1, min(26, alpha))]
if smode == "runs":
    s = []
    while len(s) < n:
        s.extend(rng.choice(letters) * rng.randint(1, 10))
    s = s[:n]
elif smode == "alt":
    k = max(2, len(letters))
    s = [("abcdefghijklmnopqrstuvwxyz")[i % k] for i in range(n)]
elif smode == "same":
    s = ["a"] * n
else:
    s = [rng.choice(letters) for _ in range(n)]
lines = ["".join(s), str(q)]
for _ in range(q):
    if qmode == "long":
        l, r = rng.randint(1, min(5, n)), rng.randint(max(1, n - 4), n)
        if l > r:
            l, r = r, l
    elif qmode == "point":
        l = rng.randint(1, n)
        r = l
    elif qmode == "short":
        l = rng.randint(1, n)
        r = min(n, l + rng.randint(0, 1))
    elif qmode == "edges":
        if rng.random() < 0.5:
            l, r = 1, rng.randint(1, n)
        else:
            l, r = rng.randint(1, n), n
    else:
        l, r = rng.randint(1, n), rng.randint(1, n)
        if l > r:
            l, r = r, l
    lines.append(f"{l} {r}")
print("\n".join(lines))
