# Args: seed m mode vocab per. Prints one test: "m", then m lines of the speech.
# vocab is the number of different base words, per is about how many words a line has.
# A line uses printable ASCII only (codes 32..126); the generator keeps every line at most 10^5 characters
# and all lines together at most 8 * 10^5 characters (it stops adding words when a limit is near).
# mode:
#   rand     - words from a vocabulary of random small words, some much more frequent than others,
#              mixed case, spaces and some punctuation between them
#   case     - the same words in wild mixed case (The, tHe, THE): counting must ignore case
#   punct    - words glued to punctuation and digits (india, "india" india! india's 2024india)
#   tie      - several words share the top count, and the largest of them is said first
#   distinct - almost every word is different (random 5 to 6 letters): the most different words
#   one      - 1 word said again and again
#   empty    - many empty lines and lines with no letters between the speech lines
#   long     - a few very long words (thousands of letters)
#   huge     - every line is 1 giant word of per letters in mixed case, then 1 short word: the answer word is huge
import random
import sys
from itertools import accumulate

args = sys.stdin.readline().split()
seed, m = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "rand"
vocab = int(args[3]) if len(args) > 3 else 20
per = int(args[4]) if len(args) > 4 else 8
rng = random.Random(seed)
LETTERS = "abcdefghijklmnopqrstuvwxyz"
PUNCT = ".,!?;:'\"-()"
TOTAL = 790000
LINE = 99000


def rword(lo, hi):
    return "".join(rng.choice(LETTERS) for _ in range(rng.randint(lo, hi)))


def casing(w, wild):
    if wild:
        return "".join(c.upper() if rng.random() < 0.5 else c for c in w)
    r = rng.random()
    if r < 0.15:
        return w.capitalize()
    if r < 0.2:
        return w.upper()
    return w


def sep():
    r = rng.random()
    if mode == "punct":
        return rng.choice([" ", ", ", "! ", "'", "-", "...", " \"", "\" ", "2024", "7", "; "])
    if r < 0.8:
        return " "
    if r < 0.9:
        return rng.choice(PUNCT) + " "
    return " " + rng.choice(["-", "--", "(", "1947"]) + " "


words = [rword(1, 7) for _ in range(max(1, vocab))]
upto = list(accumulate(1.0 / (i + 1) for i in range(len(words))))  # word i is said 1 / (i + 1) as often as the first

if mode == "tie":
    k = max(2, min(len(words), 4))
    top = sorted(words[:k], reverse=True)   # said first: the largest one


def pick(i):
    if mode == "one":
        return words[0]
    if mode == "distinct":
        return rword(5, 6)
    if mode == "long":
        return rword(2000, 4000) if rng.random() < 0.3 else rng.choice(words)
    return rng.choices(words, cum_weights=upto)[0]


out_lines = []
used = 0
if mode == "tie":
    c = max(2, per)
    seq = []
    for w in top:
        seq += [w] * c
    rest = [w for w in words if w not in top]
    for w in rest:
        seq += [w] * rng.randint(0, c - 1)
    # the largest top word is said first, the others are shuffled after it
    head = seq[:c]
    tail = seq[c:]
    rng.shuffle(tail)
    seq = head + tail
    lines = max(1, m)
    chunk = (len(seq) + lines - 1) // lines
    for i in range(lines):
        part = seq[i * chunk:(i + 1) * chunk]
        out_lines.append("".join(casing(w, False) + sep() for w in part).rstrip())
elif mode == "huge":
    big = rword(per, per)
    for i in range(m):
        out_lines.append(casing(big, True) + ", " + rng.choice(words))
else:
    for i in range(m):
        if mode == "empty" and rng.random() < 0.5:
            out_lines.append(rng.choice(["", "", "   ", "123 456", "...", "-- 7 --"]))
            continue
        line = ""
        for _ in range(per):
            w = casing(pick(i), mode == "case")
            piece = w + sep()
            if used + len(line) + len(piece) + 1 > TOTAL or len(line) + len(piece) > LINE:
                break
            line += piece
        line = line.rstrip()
        used += len(line) + 1
        out_lines.append(line)

if not any(ch.isalpha() for l in out_lines for ch in l):
    out_lines[0] = "word"
m = len(out_lines)
sys.stdout.write(f"{m}\n" + "\n".join(out_lines) + "\n")
