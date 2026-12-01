# Args: seed n points_mode name_mode. Prints one test: n, the n points, the house name.
# points_mode:
#   small  - points 0..9 (the brute checks these)
#   random - points 0..10^6
#   max    - every point 10^6: the total reaches 10^11, past a 32-bit int
#   zero   - every point 0
# name_mode:
#   words  - 2 to 4 words with 1 space between them
#   spaces - 2 to 4 words with 1 to 4 spaces between them (they must be printed as they are)
#   digits - words mixed with numbers, like "Team 7 Blue"
#   one    - 1 word, no space
#   long   - exactly 100 characters, words and runs of spaces
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
pmode = args[2] if len(args) > 2 else "random"
nmode = args[3] if len(args) > 3 else "words"
rng = random.Random(seed)
M = 10**6
if pmode == "small":
    pts = [rng.randint(0, 9) for _ in range(n)]
elif pmode == "max":
    pts = [M] * n
elif pmode == "zero":
    pts = [0] * n
else:
    pts = [rng.randint(0, M) for _ in range(n)]
WORDS = ["Shivaji", "Tagore", "Raman", "Kalpana", "Ashoka", "Tilak", "Sarojini", "Bose", "Red", "Blue",
         "Green", "Yellow", "House", "Team", "Eagles", "Tigers", "Lotus", "Ganga", "Kaveri", "Narmada"]


def word():
    w = rng.choice(WORDS)
    return w.lower() if rng.random() < 0.2 else w


if nmode == "one":
    name = word()
elif nmode == "long":
    name = word()
    while len(name) < 100:
        name += " " * rng.randint(1, 3) + word()
    name = name[:100].rstrip()
    while len(name) < 100:
        name += "X"
else:
    parts = []
    for k in range(rng.randint(2, 4)):
        if nmode == "digits" and rng.random() < 0.5:
            parts.append(str(rng.randint(0, 999)))
        else:
            parts.append(word())
    gaps = [" " * (rng.randint(1, 4) if nmode == "spaces" else 1) for _ in parts[1:]]
    name = parts[0] + "".join(g + p for g, p in zip(gaps, parts[1:]))
print(n)
print(" ".join(map(str, pts)))
print(name)
