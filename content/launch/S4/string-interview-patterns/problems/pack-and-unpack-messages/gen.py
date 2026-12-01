# Args: seed q k minlen maxlen wmode kind. Prints one test: "q", then q query lines.
# k > 0: every query has a random count of words in 1..k; k < 0: every query has exactly -k words.
# Word lengths are random in minlen..maxlen.
# Size note: the input is capped at 4 * 10^5 characters, so the largest tests are 1 or a few queries
# with very many short words (an ENCODE of 1-letter words prints 3 characters per word, so the output
# stays under 6.5 * 10^5 bytes).
# wmode (the characters of a word):
#   any     - any printable character from '!' (33) to '~' (126)
#   letters - only a..z
#   tricky  - mostly '#' and digits, so a word often looks like a length and a '#'
#   digend  - letters, but every word ends with 1 to 3 digits (catches stripping the next length)
# kind (the queries):
#   mix  - ENCODE and DECODE at random
#   enc  - only ENCODE
#   dec  - only DECODE (the packed string of random words)
#   twin - pairs: ENCODE of some words, then DECODE of their packed string
import random
import sys

args = sys.stdin.readline().split()
seed, q, k, lo, hi = (int(x) for x in args[:5])
wmode = args[5] if len(args) > 5 else "any"
kind = args[6] if len(args) > 6 else "mix"
rng = random.Random(seed)
PRINT = [chr(c) for c in range(33, 127)]


def word():
    n = rng.randint(lo, hi)
    if wmode == "letters":
        return "".join(rng.choice("abcdefghijklmnopqrstuvwxyz") for _ in range(n))
    if wmode == "tricky":
        return "".join(rng.choice("#0123456789#a") for _ in range(n))
    if wmode == "digend":
        d = min(n - 1, rng.randint(1, 3)) if n > 1 else 0
        return "".join(rng.choice("abcdefghijklmnopqrstuvwxyz") for _ in range(n - d)) + \
            "".join(rng.choice("0123456789") for _ in range(d))
    return "".join(rng.choice(PRINT) for _ in range(n))


def pack(ws):
    return "".join(str(len(w)) + "#" + w for w in ws)


lines = [str(q)]
pending = None
for t in range(q):
    cnt = -k if k < 0 else rng.randint(1, k)
    if kind == "twin":
        if pending is None:
            pending = [word() for _ in range(cnt)]
            lines.append("ENCODE " + str(len(pending)) + " " + " ".join(pending))
        else:
            lines.append("DECODE " + pack(pending))
            pending = None
        continue
    ws = [word() for _ in range(cnt)]
    kd = kind if kind != "mix" else rng.choice(["enc", "dec"])
    if kd == "enc":
        lines.append("ENCODE " + str(cnt) + " " + " ".join(ws))
    else:
        lines.append("DECODE " + pack(ws))
sys.stdout.write("\n".join(lines) + "\n")
