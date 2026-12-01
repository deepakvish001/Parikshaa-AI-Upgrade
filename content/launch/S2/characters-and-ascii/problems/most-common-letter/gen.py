# Args: seed n [mode]. Prints one test: one line of n printable characters, no space at either end.
# Modes: random (default: letters of both cases, digits, spaces, signs),
#        mixedcase (few letters, each written in both cases, so case must be merged),
#        tie (k letters with exactly the same count, plus digits and spaces),
#        noletters (digits, spaces and signs only), heavy (one letter far more common, in both cases).
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
lower = "abcdefghijklmnopqrstuvwxyz"
digits = "0123456789"
signs = "!?.,;:-'()@#&*/+=[]_^`{}|~"


def other():
    return rng.choice(digits + signs + "   ")


out = []
if mode == "tie":
    k = rng.randint(2, 6)
    letters = rng.sample(lower, k)
    each = max(1, n // (k + 1))
    for ch in letters:
        for _ in range(each):
            out.append(ch if rng.random() < 0.5 else ch.upper())
    while len(out) < n:
        out.append(rng.choice(digits + " "))
    rng.shuffle(out)
    out = out[:n] if len(out) > n else out
elif mode == "noletters":
    out = [other() for _ in range(n)]
elif mode == "mixedcase":
    letters = rng.sample(lower, 4)
    for _ in range(n):
        ch = rng.choice(letters)
        out.append(ch.upper() if rng.random() < 0.6 else ch)
elif mode == "heavy":
    star = rng.choice(lower)
    for _ in range(n):
        r = rng.random()
        if r < 0.3:
            out.append(star.upper() if rng.random() < 0.5 else star)
        elif r < 0.8:
            ch = rng.choice(lower)
            out.append(ch.upper() if rng.random() < 0.3 else ch)
        else:
            out.append(other())
else:
    for _ in range(n):
        r = rng.random()
        if r < 0.55:
            out.append(rng.choice(lower))
        elif r < 0.75:
            out.append(rng.choice(lower).upper())
        else:
            out.append(other())
for end in (0, len(out) - 1):
    while out[end] == " ":
        out[end] = rng.choice(digits)
print("".join(out))
