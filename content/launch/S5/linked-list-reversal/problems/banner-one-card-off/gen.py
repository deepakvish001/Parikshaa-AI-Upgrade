# Args: seed t nmin nmax [mode] [sigma] [straight]. Prints t banners: n h, then a string of n letters
# (letter i is on card i), then next[1..n]. Letters come from the first sigma letters (default 3).
# Modes: pal (reads the same both ways), pal1 (a palindrome with one extra card put in somewhere),
#        pal2 (two extra cards), change (a palindrome with one card's letter changed), rand (random letters),
#        wall (a^k b c d a^k cut to length n: the answer is NO and every removal must be checked deep inside),
#        mix (each banner picks one of pal, pal1, pal2, change, rand).
# straight = 1 keeps the chain as 1, 2, ..., n; otherwise the card numbers are shuffled.
import random
import sys

args = sys.stdin.readline().split()
seed, t, nmin, nmax = map(int, args[:4])
mode = args[4] if len(args) > 4 else "mix"
sigma = int(args[5]) if len(args) > 5 else 3
straight = len(args) > 6 and args[6] == "1"
rng = random.Random(seed)
ALPHA = "abcdefghijklmnopqrstuvwxyz"[:sigma]
MODES = ["pal", "pal1", "pal2", "change", "rand"]


def palindrome(length):
    half = [rng.choice(ALPHA) for _ in range(length // 2)]
    mid = [rng.choice(ALPHA)] if length % 2 else []
    return half + mid + half[::-1]


out = [str(t)]
for _ in range(t):
    m = rng.choice(MODES) if mode == "mix" else mode
    n = rng.randint(nmin, nmax)
    if m == "pal":
        s = palindrome(n)
    elif m == "pal1":
        s = palindrome(n - 1)
        s.insert(rng.randint(0, len(s)), rng.choice(ALPHA))
    elif m == "pal2" and n >= 2:
        s = palindrome(n - 2)
        s.insert(rng.randint(0, len(s)), rng.choice(ALPHA))
        s.insert(rng.randint(0, len(s)), rng.choice(ALPHA))
    elif m == "change":
        s = palindrome(n)
        s[rng.randrange(n)] = rng.choice(ALPHA)
    elif m == "wall":
        k = max(0, (n - 3) // 2)
        s = list("a" * k + "bcd" + "a" * k)
        while len(s) < n:
            s.append("a")
        s = s[:n]
    else:
        s = [rng.choice(ALPHA) for _ in range(n)]
    order = list(range(1, n + 1))
    if not straight:
        rng.shuffle(order)
    letters = [""] * (n + 1)
    for pos, card in enumerate(order):
        letters[card] = s[pos]
    nxt = [0] * (n + 1)
    for a, b in zip(order, order[1:]):
        nxt[a] = b
    out.append(f"{n} {order[0]}")
    out.append("".join(letters[1:]))
    out.append(" ".join(map(str, nxt[1:])))
print("\n".join(out))
