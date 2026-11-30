# Args: seed t mode. Prints one test.
# Modes: mix (both kinds), num (numbers only), word (words only), wide (numbers past 32 bits),
# close (numbers that differ by little, words that share a prefix), equal (half the chits are equal pairs).
import random
import sys

args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "mix"
rng = random.Random(seed)
LIM = 10 ** 18


def number(min_digits=1):
    d = rng.randint(min_digits, 19)
    if d == 19:
        v = LIM
    elif d == 1:
        v = rng.randint(0, 9)
    else:
        v = rng.randint(10 ** (d - 1), 10 ** d - 1)
    return -v if v and rng.random() < 0.5 else v


def word(n=None):
    n = n or rng.randint(1, 20)
    return "".join(rng.choice("abcdefghijklmnopqrstuvwxyz") for _ in range(n))


def chit(kind):
    if kind == "num":
        if mode == "wide":
            x, y = number(11), number(11)
        elif mode == "close":
            x = number()
            y = max(-LIM, min(LIM, x + rng.choice([-1, 1, -9, 9, 10, -10, 1 - 2 * x])))
        else:
            x, y = number(), number()
        if mode == "equal" and rng.random() < 0.5:
            y = x
        return f"num {x} {y}"
    if mode == "close":
        base = word(rng.randint(1, 15))
        x = base + word(rng.randint(1, 5)) if rng.random() < 0.7 else base
        y = base + word(rng.randint(1, 5))
    else:
        x, y = word(), word()
    if mode == "equal" and rng.random() < 0.5:
        y = x
    return f"word {x} {y}"


lines = []
for _ in range(t):
    if mode in ("num", "wide"):
        kind = "num"
    elif mode == "word":
        kind = "word"
    else:
        kind = rng.choice(["num", "word"])
    lines.append(chit(kind))
print(t)
print("\n".join(lines))
