# Args: seed t maxlen [mode]. Prints one test: t, then t lines "E word" or "D code".
# Every word has 1..maxlen letters (maxlen <= 100000), and all words together stay within 600000 letters.
# Modes: random (default, runs of 1 to 5), singles (mostly runs of 1), big (runs of 10 to 999),
#        huge (very long runs, up to the whole word), encode (only E lines), decode (only D lines).
import random
import sys

args = sys.stdin.readline().split()
seed, t, maxlen = map(int, args[:3])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
alpha = "abcdefghijklmnopqrstuvwxyz"
budget = 600000


def run_length():
    r = rng.random()
    if mode == "singles":
        return 1 if r < 0.85 else rng.randint(2, 3)
    if mode == "big":
        return rng.randint(10, 999) if r < 0.6 else rng.randint(1, 3)
    if mode == "huge":
        return rng.randint(1000, 100000) if r < 0.3 else rng.randint(1, 12)
    return rng.randint(1, 5) if r < 0.9 else rng.randint(6, 30)


def make_word(limit):
    target = rng.randint(1, limit)
    parts = []
    size = 0
    last = ""
    while size < target:
        c = rng.choice(alpha)
        while c == last:
            c = rng.choice(alpha)
        k = min(run_length(), target - size)
        parts.append(c * k)
        size += k
        last = c
    return "".join(parts)


def encode(word):
    out = []
    i = 0
    while i < len(word):
        j = i
        while j < len(word) and word[j] == word[i]:
            j += 1
        out.append(word[i] if j - i == 1 else word[i] + str(j - i))
        i = j
    return "".join(out)


lines = [str(t)]
left = budget
for k in range(t):
    limit = max(1, min(maxlen, left - (t - k - 1)))
    w = make_word(limit)
    left -= len(w)
    if mode == "encode" or (mode != "decode" and rng.random() < 0.5):
        lines.append("E " + w)
    else:
        lines.append("D " + encode(w))
print("\n".join(lines))
