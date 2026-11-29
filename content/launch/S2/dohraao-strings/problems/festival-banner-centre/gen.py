# Args: seed w t [mode]. Prints one test: the width w, then t lines of length 1..w.
# Modes: random (default), odd (every pad is odd), even (every pad is even), full (every line is w long),
#        one (every line is one character), spaces (many spaces inside the lines, some two in a row).
import random
import sys

args = sys.stdin.readline().split()
seed, w, t = map(int, args[:3])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"
punct = "!&-.,'%:#@?"


def edge_char():
    return rng.choice(letters + punct)


def inner_char():
    r = rng.random()
    if r < (0.4 if mode == "spaces" else 0.15):
        return " "
    if r < 0.5:
        return rng.choice(punct)
    return rng.choice(letters)


def make(length):
    if length == 1:
        return edge_char()
    return edge_char() + "".join(inner_char() for _ in range(length - 2)) + edge_char()


lines = [f"{w} {t}"]
for _ in range(t):
    if mode == "full":
        length = w
    elif mode == "one":
        length = 1
    elif mode in ("odd", "even"):
        want = 1 if mode == "odd" else 0
        choices = [x for x in range(1, w + 1) if (w - x) % 2 == want]
        length = rng.choice(choices) if choices else 1
    else:
        length = rng.randint(1, w)
    lines.append(make(length))
print("\n".join(lines))
