# Args: seed n q lmax vmode qmode. Prints one test: "n q", the n names of the diary in dictionary order on
# 1 line, then the q typed prefixes on 1 line.
# Size note: the stated limits are n, q <= 10^5 and words of up to 10 letters, but 2 * 10^5 words of 10
# letters are 2.2 MB, far over the 900 KB input cap. So the tests with n or q near 10^5 use words of at most
# 3 or 4 letters, and the tests with 10-letter words stop at about 5 * 10^4 words in all.
# vmode (the diary, sorted, names may repeat):
#   mix   - names of 1..lmax letters a..z, some repeated
#   abc   - letters a, b, c only: many names share long prefixes
#   zed   - letters a, y, z only: many names have a z right after a shared prefix
#   same  - 1 name repeated n times
#   dist  - all names different
# qmode (the prefixes):
#   pref  - a prefix (random length) of a random diary name: always at least 1 match
#   rand  - a random string of 1..lmax letters from the diary's letters
#   full  - a whole diary name
#   zend  - a prefix that ends with z, or a prefix of a name followed by z (catches p + 'z')
#   long  - a diary name with 1 or 2 extra letters: usually 0 matches
#   tiny  - 1 letter a..z
#   mix   - a mix of pref, rand, full, zend and long
import random
import sys

args = sys.stdin.readline().split()
seed, n, q, lmax = int(args[0]), int(args[1]), int(args[2]), int(args[3])
vmode = args[4] if len(args) > 4 else "mix"
qmode = args[5] if len(args) > 5 else "mix"
rng = random.Random(seed)
alpha = {"abc": "abc", "zed": "ayz"}.get(vmode, "abcdefghijklmnopqrstuvwxyz")


def rword(lo=1, hi=None):
    return "".join(rng.choice(alpha) for _ in range(rng.randint(lo, hi or lmax)))


if vmode == "same":
    w = rword()
    book = [w] * n
else:
    cap = sum(len(alpha) ** L for L in range(1, lmax + 1))
    k = n if vmode == "dist" else rng.randint(max(1, n // 3), n)
    k = min(k, cap)
    s = set()
    while len(s) < k:
        s.add(rword())
    names = sorted(s)
    book = names[:]
    while len(book) < n:
        book.append(rng.choice(names))
    book.sort()
n = len(book)


def ask(qm):
    if qm == "mix":
        qm = rng.choice(["pref", "rand", "full", "zend", "long"])
    w = rng.choice(book)
    if qm == "pref":
        return w[:rng.randint(1, len(w))]
    if qm == "full":
        return w
    if qm == "zend":
        cut = w[:rng.randint(1, len(w))]
        if "z" in cut[:-1] and rng.random() < 0.5:
            cut = cut[:cut.rindex("z") + 1]
        elif cut[-1] != "z":
            cut = cut[:-1] + "z" if rng.random() < 0.5 or len(cut) >= 10 else cut + "z"
        return cut[:10]
    if qm == "long":
        return (w + "".join(rng.choice(alpha) for _ in range(rng.randint(1, 2))))[:10]
    if qm == "tiny":
        return rng.choice("abcdefghijklmnopqrstuvwxyz")
    return rword()


ps = [ask(qmode) for _ in range(q)]
sys.stdout.write(f"{n} {q}\n" + " ".join(book) + "\n" + " ".join(ps) + "\n")
