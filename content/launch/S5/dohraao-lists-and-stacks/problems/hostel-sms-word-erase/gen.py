# Args: seed t L mode. Prints one test: t key strings, each of length 1..L (exactly L in mode long).
# Modes: random (letters, spaces, < and ^ mixed),
#        words (short words with runs of spaces, and many ^),
#        back (many < and ^, often on an empty message),
#        long (long words and long runs of spaces, then a few ^ that each delete a lot).
import random
import sys

args = sys.stdin.readline().split()
seed, t, L = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
LET = "abcdefghijklmnopqrstuvwxyz"


def one(n):
    s = []
    while len(s) < n:
        r = rng.random()
        if mode == "words":
            if r < 0.55:
                s.extend(rng.choice(LET) for _ in range(rng.randint(1, 4)))
            elif r < 0.8:
                s.extend("_" * rng.randint(1, 3))
            elif r < 0.95:
                s.append("^")
            else:
                s.append("<")
        elif mode == "back":
            s.append(rng.choice(LET) if r < 0.4 else ("_" if r < 0.5 else ("<" if r < 0.75 else "^")))
        elif mode == "long":
            if r < 0.6:
                s.extend(rng.choice(LET) for _ in range(rng.randint(1, max(1, n // 20))))
            elif r < 0.85:
                s.extend("_" * rng.randint(1, max(1, n // 50)))
            elif r < 0.97:
                s.append("^")
            else:
                s.append("<")
        else:
            s.append(rng.choice(LET) if r < 0.7 else ("_" if r < 0.82 else ("<" if r < 0.91 else "^")))
    return "".join(s[:n])


lines = []
for _ in range(t):
    n = L if mode == "long" else rng.randint(1, L)
    lines.append(one(n))
print(t)
print("\n".join(lines))
