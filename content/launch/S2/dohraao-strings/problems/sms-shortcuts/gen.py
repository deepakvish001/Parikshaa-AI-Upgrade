# Args: seed k n [mode]. Prints one test: k shortcuts, then a message of about n words (cut at 50000 chars).
# Modes: random (default), inside (many words hold a shortcut inside them), prefix (shortcuts that are
#        prefixes of each other), none (no word is a shortcut), all (every word is a shortcut), long (long words).
import random
import sys

args = sys.stdin.readline().split()
seed, k, n = map(int, args[:3])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
parts = ["good", "morning", "night", "take", "care", "see", "you", "later", "thank", "by", "the", "way",
         "on", "my", "be", "right", "back", "okay", "talk", "to", "soon", "please", "call", "me", "at", "home",
         "what", "are", "doing", "not", "sure", "love", "bhai", "aaja", "jaldi", "kal", "milte", "hain"]
alpha = "abcdefghijklmnopqrstuvwxyz"
small = "abcgmtu" if mode in ("inside", "prefix") else alpha


def make_full():
    while True:
        w = "-".join(rng.choice(parts) for _ in range(rng.randint(1, 3)))
        if 2 <= len(w) <= 15:
            return w


shorts = []
if mode == "prefix":
    base = "".join(rng.choice(small) for _ in range(5))
    for L in range(1, 6):
        if len(shorts) < k:
            shorts.append(base[:L])
while len(shorts) < k:
    s = "".join(rng.choice(small) for _ in range(rng.randint(1, 5 if mode != "inside" else 3)))
    if s not in shorts:
        shorts.append(s)
fulls = [make_full() for _ in range(k)]


def other_word():
    while True:
        if mode == "inside":
            s = rng.choice(shorts)
            w = "".join(rng.choice(small) for _ in range(rng.randint(0, 3))) + s + "".join(rng.choice(small) for _ in range(rng.randint(0, 3)))
        elif mode == "long":
            w = "".join(rng.choice(alpha) for _ in range(rng.randint(10, 20)))
        elif rng.random() < 0.5:
            w = rng.choice(parts)
        else:
            w = "".join(rng.choice(alpha) for _ in range(rng.randint(1, 8)))
        if 1 <= len(w) <= 20 and w not in shorts:
            return w


words = []
total = -1
for _ in range(n):
    if mode == "none":
        w = other_word()
    elif mode == "all":
        w = rng.choice(shorts)
    else:
        w = rng.choice(shorts) if rng.random() < 0.4 else other_word()
    if total + 1 + len(w) > 50000:
        break
    words.append(w)
    total += 1 + len(w)
lines = [str(k)] + [shorts[i] + " " + fulls[i] for i in range(k)] + [" ".join(words)]
print("\n".join(lines))
