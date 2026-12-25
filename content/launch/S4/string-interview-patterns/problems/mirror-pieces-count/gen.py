# Args: seed n mode [k]. Prints one test: n, then a bangle row of n lowercase letters.
# mode:
#   rand k   - random letters from the first k letters of the alphabet
#   same     - 1 letter repeated n times (every piece is a mirror: the largest count and the slowest case for checking every piece)
#   alt      - 2 letters taking turns: abab... (every odd-length piece is a mirror)
#   period k - a random mirror word of length k repeated (many long mirror pieces)
#   palin k  - the whole row is a random mirror over k letters
#   near k   - a mirror over k letters with 1 letter changed
#   plant k  - a background with no mirror piece longer than 1, and 1 planted mirror piece of length k
#   tie k    - the same background and 2 different planted mirror pieces of length k
#   tieeven k- like tie, but the 2 planted pieces have even length k, the first one ending just before the middle
#   cycle    - abc...zabc...: no mirror piece longer than 1 letter (the count is exactly n)
#   blocks k - runs of 1..k equal letters from 3 letters (many even-length pieces)
#   edges k  - a mirror piece of length k at the very start and another of length k at the very end
#   thue     - Thue-Morse word over a, b: breaks a mirror check that hashes modulo 2^64
import random
import sys

args = sys.stdin.readline().split()
seed, n, mode = int(args[0]), int(args[1]), args[2]
k = int(args[3]) if len(args) > 3 else 0
rng = random.Random(seed)
AL = "abcdefghijklmnopqrstuvwxyz"


def mirror(length, letters):
    half = [rng.choice(letters) for _ in range((length + 1) // 2)]
    return half + half[::-1][length % 2:]


def background(length):
    # no 2 equal letters at distance 1 or 2, so no mirror piece longer than 1 letter
    out = []
    for i in range(length):
        while True:
            ch = rng.choice(AL)
            if (i < 1 or out[i - 1] != ch) and (i < 2 or out[i - 2] != ch):
                break
        out.append(ch)
    return out


def put(s, at, piece):
    s[at:at + len(piece)] = piece
    # stop the planted piece from growing: the letters just outside it must differ
    left, right = at - 1, at + len(piece)
    if left >= 0 and right < len(s):
        while s[left] == s[right] or (right + 1 < len(s) and s[right] == s[right + 1]) or s[right] == s[right - 1]:
            s[right] = rng.choice(AL)


if mode == "rand":
    s = [rng.choice(AL[:k]) for _ in range(n)]
elif mode == "same":
    s = [rng.choice(AL)] * n
elif mode == "alt":
    a, b = rng.sample(AL, 2)
    s = [a if i % 2 == 0 else b for i in range(n)]
elif mode == "period":
    unit = mirror(k, AL[:3])
    s = (unit * (n // k + 1))[:n]
elif mode == "palin":
    s = mirror(n, AL[:k])
elif mode == "near":
    s = mirror(n, AL[:k])
    i = rng.randrange(n)
    s[i] = rng.choice([ch for ch in AL[:max(k, 2)] if ch != s[i]])
elif mode == "plant":
    s = background(n)
    put(s, rng.randint(0, n - k), mirror(k, AL[:2]))
elif mode in ("tie", "tieeven"):
    s = background(n)
    p1 = mirror(k, AL[:2])
    p2 = mirror(k, AL[2:4])
    a = rng.randint(1, n // 2 - k - 1) if mode == "tie" else n // 2 - k - 1
    b = rng.randint(n // 2 + 1, n - k - 1)
    put(s, a, p1)
    put(s, b, p2)
elif mode == "cycle":
    off = rng.randrange(26)
    s = [AL[(i + off) % 26] for i in range(n)]
elif mode == "blocks":
    s = []
    while len(s) < n:
        s += [rng.choice("abc")] * rng.randint(1, k)
    s = s[:n]
elif mode == "edges":
    s = background(n)
    put(s, 0, mirror(k, AL[:2]))
    put(s, n - k, mirror(k, AL[2:4]))
elif mode == "thue":
    s = ["ab"[bin(i).count("1") % 2] for i in range(n)]
else:
    raise SystemExit("unknown mode " + mode)

sys.stdout.write(f"{n}\n{''.join(s)}\n")
