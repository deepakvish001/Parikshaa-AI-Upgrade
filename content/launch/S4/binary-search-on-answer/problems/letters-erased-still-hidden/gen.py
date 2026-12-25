# Args: seed n m r smode pmode emode [A]. Prints one test: s, p, r, then the r wipe positions.
# n = |s|, m = |p| (pmode sub: m is capped at n), r = number of wipes (capped at n), A = alphabet size (letters a..).
# Size note: with n = 10^5 the wipe list alone is about 590 KB (numbers up to 6 digits), so the largest tests use
# |p| <= 5 * 10^4 to stay under 900 KB; the stated limit |p| <= 10^5 is reached by a test with a short wipe list.
# smode (the board s):
#   rand  - random letters from the first A letters
#   same  - every letter is 'a'
#   runs  - long runs of the same letter (aaaabbbbcccc...)
#   two   - only 'a' and 'b', mostly 'a'
# pmode (the word p):
#   sub   - a subsequence of s: m positions chosen at random (so p is hidden at the start)
#   tail  - a subsequence of s that ends near the end of s (the check must read almost all of s)
#   rand  - m random letters from the first A letters (often not hidden at all)
#   none  - a subsequence of s with 1 letter changed to 'z', which is never in s when A < 26 (answer -1)
#   reorder - the letters of a subsequence of s, sorted: the letters are all there, but not in that order
#             (a check that only counts letters says it is hidden)
#   long  - p = s with every 2nd letter, so m is about n / 2 (m is ignored)
# emode (the wipe order):
#   rand    - r distinct random positions
#   spare   - first the positions that the chosen copy of p does not use, in random order, then the others
#   hitfirst- first the positions of the chosen copy of p, then the rest
#   left    - positions 1, 2, 3, ... in order
#   right   - positions n, n - 1, ... in order
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, r = (int(x) for x in args[:4])
smode, pmode, emode = args[4], args[5], args[6]
A = int(args[7]) if len(args) > 7 else 26
rng = random.Random(seed)
letters = "abcdefghijklmnopqrstuvwxyz"[:A]
r = min(r, n)

if smode == "rand":
    s = [rng.choice(letters) for _ in range(n)]
elif smode == "same":
    s = ["a"] * n
elif smode == "runs":
    s = []
    while len(s) < n:
        s += [rng.choice(letters)] * rng.randint(1, 50)
    s = s[:n]
elif smode == "two":
    s = ["b" if rng.random() < 0.1 else "a" for _ in range(n)]
else:
    raise SystemExit("unknown smode " + smode)

used = []
if pmode in ("sub", "none"):
    m = min(m, n)
    used = sorted(rng.sample(range(n), m))
    p = [s[i] for i in used]
    if pmode == "none":
        p[rng.randrange(m)] = "z"
elif pmode == "reorder":
    m = min(m, n)
    p = sorted(s[i] for i in rng.sample(range(n), m))
elif pmode == "tail":
    m = min(m, n)
    used = sorted(rng.sample(range(n - 1), m - 1)) + [n - 1]
    p = [s[i] for i in used]
elif pmode == "rand":
    p = [rng.choice(letters) for _ in range(m)]
elif pmode == "long":
    used = list(range(0, n, 2))
    p = [s[i] for i in used]
else:
    raise SystemExit("unknown pmode " + pmode)

if emode == "rand":
    order = rng.sample(range(n), r)
elif emode in ("spare", "hitfirst"):
    us = set(used)
    a = [i for i in range(n) if i not in us]
    b = [i for i in range(n) if i in us]
    rng.shuffle(a)
    rng.shuffle(b)
    order = (a + b) if emode == "spare" else (b + a)
    order = order[:r]
elif emode == "left":
    order = list(range(r))
elif emode == "right":
    order = list(range(n - 1, n - 1 - r, -1))
else:
    raise SystemExit("unknown emode " + emode)

sys.stdout.write("".join(s) + "\n" + "".join(p) + "\n" + str(r) + "\n" + " ".join(str(i + 1) for i in order) + "\n")
