# Args: seed L A X mode. Prints one test: the name (L letters from A different letters), the 26 letter
# counts in the stock, then w, the number of blank pieces.
# mode:
#   exact    - picks an answer X (X = -1: as large as the 10^12 cap allows), takes away a random part of
#              the letters that X boards need and sets w to exactly what is taken away: X boards use
#              every blank, X + 1 boards are short (catches a strict "short < w" test)
#   spare    - like exact, but w has some extra blanks that are still not enough for 1 more board
#   nowild   - like exact, then w = 0 and the stock gets back what was taken away
#   onlywild - the stock has none of the name's letters; w = X * L + a remainder below L
#   onescarce - 1 letter of the name has almost no stock, the others have plenty, and there are many blanks
#              (catches "boards from the stock first, then w // L boards from blanks")
#   rand     - every count random in 0..X, w random in 0..X
# Letters that are not in the name get random counts too (they never help).
import random
import sys

args = sys.stdin.readline().split()
seed, L, A, X = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "exact"
rng = random.Random(seed)
CAP = 10**12

letters = rng.sample(range(26), A)
word = [rng.choice(letters) for _ in range(L)]
for i, c in enumerate(letters[:L]):
    word[i] = c          # every chosen letter appears at least once when L >= A
rng.shuffle(word)
need = [0] * 26
for c in word:
    need[c] += 1
mx = max(need)
if X < 0:
    X = CAP // mx
X = min(X, CAP // mx)

have = [0] * 26
for c in range(26):
    if need[c] == 0:
        have[c] = rng.randint(0, min(CAP, max(1, X)))
w = 0
if mode == "rand":
    for c in range(26):
        have[c] = rng.randint(0, X)
    w = rng.randint(0, X)
elif mode == "onescarce":
    cs = rng.choice(word)
    for c in range(26):
        if need[c]:
            have[c] = min(CAP, need[c] * X)
    have[cs] = rng.randint(0, min(CAP, need[cs] * 2))
    w = min(CAP, rng.randint(X // 2, X))
elif mode == "onlywild":
    for c in range(26):
        if need[c]:
            have[c] = 0
    w = min(CAP, X * L) + rng.randint(0, L - 1)
    w = min(w, CAP)
else:
    taken = 0
    for c in range(26):
        if need[c]:
            full = need[c] * X
            cut = rng.randint(0, full) if rng.random() < 0.6 else 0
            have[c] = full - cut
            taken += cut
    if mode == "exact":
        w = taken
    elif mode == "spare":
        w = taken + rng.randint(0, L - 1)
    elif mode == "nowild":
        for c in range(26):
            if need[c]:
                have[c] = min(CAP, need[c] * X + rng.randint(0, need[c] - 1))
        w = 0
    else:
        raise SystemExit("unknown mode " + mode)
    w = min(w, CAP)

name = "".join(chr(97 + c) for c in word)
sys.stdout.write(name + "\n" + " ".join(map(str, have)) + "\n" + str(w) + "\n")
