# Args: seed n q lmax vmode qmode. Prints one test: "n q", the n names of the sorted gate book on 1 line,
# then q lines "x y" with x <= y in dictionary order.
# Size note: the stated limits are n <= 2 * 10^5, q <= 10^5 and names of up to 10 letters, but a test at all
# 3 limits at once would be about 3.3 MB, far over the 900 KB input cap. So the tests with n near 2 * 10^5
# use names of 1 or 2 letters (lmax 2), the test with q = 10^5 uses a small book and mostly 1-letter
# questions, and the tests with 10-letter names stop at about 6 * 10^4 lines.
# vmode (the book):
#   mix     - names of 1..lmax letters a..z, random repeat counts
#   abc     - names of 1..lmax letters from a, b, c only: many names are prefixes of others
#   one     - a single name repeated n times
#   distinct- every line a different name
#   heavy   - only 3..6 different names, each with a long block
# qmode (the questions):
#   both    - x and y both in the book
#   mixq    - each of x, y is in the book with chance 0.6, otherwise a random name
#   same    - x = y, mostly in the book
#   near    - absent names that differ from a book name by 1 letter added, removed or changed
#   ends    - x is the first name or y is the last name of the book
#   tiny    - 1-letter names only (short lines for the largest q)
import random
import sys

args = sys.stdin.readline().split()
seed, n, q, lmax = int(args[0]), int(args[1]), int(args[2]), int(args[3])
vmode = args[4] if len(args) > 4 else "mix"
qmode = args[5] if len(args) > 5 else "mixq"
rng = random.Random(seed)
AZ = "abcdefghijklmnopqrstuvwxyz"


def rname(alpha, lo=1, hi=None):
    hi = hi or lmax
    return "".join(rng.choice(alpha) for _ in range(rng.randint(lo, hi)))


def distinct_names(k, alpha):
    # k different names; stops early if the alphabet cannot give that many
    cap = sum(len(alpha) ** L for L in range(1, lmax + 1))
    k = min(k, cap)
    s = set()
    if k > cap // 2:
        allnames = [""]
        out = []
        for L in range(1, lmax + 1):
            allnames = [p + c for p in allnames for c in alpha]
            out += allnames
            if len(out) > 4 * k + 1000:
                break
        return sorted(rng.sample(out, min(k, len(out))))
    while len(s) < k:
        s.add(rname(alpha))
    return sorted(s)


alpha = "abc" if vmode == "abc" else AZ
if vmode == "one":
    names = [rname(alpha)]
    counts = [n]
elif vmode == "distinct":
    names = distinct_names(n, alpha)
    counts = [1] * len(names)
else:
    if vmode == "heavy":
        k = rng.randint(3, 6)
    else:
        k = rng.randint(max(1, n // 6), max(1, n // 2))
    names = distinct_names(min(k, n), alpha)
    k = len(names)
    # random positive counts summing to n
    cuts = sorted(rng.sample(range(1, n), k - 1)) if k > 1 else []
    edges = [0] + cuts + [n]
    counts = [edges[i + 1] - edges[i] for i in range(k)]
book = []
for nm, c in zip(names, counts):
    book += [nm] * c
n = len(book)
present = names


def absent_near():
    base = rng.choice(present)
    for _ in range(20):
        r = rng.random()
        if r < 0.35 and len(base) < lmax:
            cand = base + rng.choice(alpha)
        elif r < 0.7 and len(base) > 1:
            cand = base[:-1]
        else:
            i = rng.randrange(len(base))
            cand = base[:i] + rng.choice(alpha) + base[i + 1:]
        if cand not in pset:
            return cand
    return rname(alpha)


pset = set(present)


def pick(qm):
    if qm == "tiny":
        return rng.choice(AZ)
    if qm == "both":
        return rng.choice(present)
    if qm == "near":
        return absent_near() if rng.random() < 0.6 else rng.choice(present)
    if rng.random() < 0.6:
        return rng.choice(present)
    return rname(alpha) if rng.random() < 0.5 else absent_near()


lines = [f"{n} {q}", " ".join(book)]
for _ in range(q):
    if qmode == "same":
        x = rng.choice(present) if rng.random() < 0.8 else absent_near()
        y = x
    elif qmode == "ends":
        if rng.random() < 0.5:
            x, y = present[0], pick("mixq")
        else:
            x, y = pick("mixq"), present[-1]
    else:
        x, y = pick(qmode), pick(qmode)
    if x > y:
        x, y = y, x
    lines.append(f"{x} {y}")
sys.stdout.write("\n".join(lines) + "\n")
