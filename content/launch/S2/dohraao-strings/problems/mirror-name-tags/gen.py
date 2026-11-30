# Args: seed t maxlen [mode]. Prints one test: t uppercase words, each 1..maxlen letters.
# Modes: mix (default: the four kinds below at random), mirror (palindromes of mirror letters),
#        pal (palindromes with at least one letter that does not mirror), mletters (only mirror letters,
#        not a palindrome), random (any letters), middle (palindromes whose only bad letter is the middle one).
import random
import sys

args = sys.stdin.readline().split()
seed, t, maxlen = map(int, args[:3])
mode = args[3] if len(args) > 3 else "mix"
rng = random.Random(seed)
M = "AHIMOTUVWXY"
BAD = "BCDEFGJKLNPQRSZ"
ALL = M + BAD


def pal_of(pool, L):
    half = [rng.choice(pool) for _ in range(L // 2)]
    mid = [rng.choice(pool)] if L % 2 else []
    return half + mid + half[::-1]


def make(kind, L):
    if kind == "mirror":
        return "".join(pal_of(M, L))
    if kind == "pal":
        w = pal_of(ALL, L)
        k = rng.randrange(L)
        w[k] = w[L - 1 - k] = rng.choice(BAD)
        return "".join(w)
    if kind == "middle":
        L = L if L % 2 else max(1, L - 1)
        w = pal_of(M, L)
        w[L // 2] = rng.choice(BAD)
        return "".join(w)
    if kind == "mletters":
        L = max(L, 2)
        w = [rng.choice(M) for _ in range(L)]
        if w == w[::-1]:
            w[-1] = rng.choice([c for c in M if c != w[0]])
        return "".join(w)
    return "".join(rng.choice(ALL) for _ in range(L))


lines = [str(t)]
for _ in range(t):
    kind = rng.choice(["mirror", "pal", "mletters", "random"]) if mode == "mix" else mode
    lines.append(make(kind, rng.randint(1, maxlen)))
print("\n".join(lines))
