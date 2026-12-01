# Args: seed t words [mode]. Prints one test file with t messages of about `words` words each.
# Modes: random (default: everyday SMS words), exact (each message is built from parts of exactly 160 characters),
#        long (words of 20 to 160 characters), short (one-letter and two-letter words, many spaces),
#        tight (parts of exactly 159 or 160 characters, so the joining space decides), one (single words only).
import random
import sys

args = sys.stdin.readline().split()
seed, t, nwords = map(int, args[:3])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
VOCAB = ["namaste", "bhai", "kal", "milte", "hain", "train", "late", "hai", "ghar", "pahuncho", "ok", "thik", "5",
         "baje", "station", "pe", "aana", "diwali", "ki", "shubhkamnayein!", "paise", "bhej", "do", "pls", "call",
         "me", "asap", "haan", "nahi", "accha", "mummy", "ne", "bola", "sabzi", "le", "aao", "exam", "kab", "hai?",
         "12:30", "tak", "result", "aaya", "party", "kahan", "chalo", "Rs.500", "recharge", "karo", "@Ravi"]
LETTERS = "abcdefghijklmnopqrstuvwxyz"


def word(size):
    return "".join(rng.choice(LETTERS) for _ in range(size))


def exact_part(total):
    # Words joined by single spaces with a total length of exactly `total` characters.
    while True:
        words, rem = [], total
        while True:
            need = 0 if not words else 1
            if rem - need <= 14:
                last = rem - need
                if last >= 1:
                    words.append(word(last))
                    return words
                break
            w = rng.choice(VOCAB) if rng.random() < 0.7 else word(rng.randint(1, 12))
            if need + len(w) > rem:
                continue
            words.append(w)
            rem -= need + len(w)


lines = [str(t)]
for _ in range(t):
    if mode in ("exact", "tight"):
        msg = []
        for _ in range(max(1, nwords // 25)):
            size = 160 if mode == "exact" else rng.choice([159, 160])
            msg.extend(exact_part(size))
    elif mode == "long":
        msg = [word(rng.randint(20, 160)) for _ in range(rng.randint(1, nwords))]
    elif mode == "short":
        msg = [word(rng.randint(1, 2)) for _ in range(rng.randint(1, nwords))]
    elif mode == "one":
        msg = [rng.choice(VOCAB) if rng.random() < 0.5 else word(rng.randint(1, 160))]
    else:
        msg = [rng.choice(VOCAB) for _ in range(rng.randint(1, nwords))]
    lines.append(" ".join(msg))
print("\n".join(lines))
