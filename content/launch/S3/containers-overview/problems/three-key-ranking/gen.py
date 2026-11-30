# Args: seed n mode. Prints one test. Every name is different.
# Modes:
#   small  - solved 0..3, penalty 0..20, names of 1..3 letters from a..e: many ties (the brute checks these)
#   random - solved 0..12, penalty 0..10^5, names of 1..8 letters
#   ties   - every team has the same solved and penalty: only the names decide
#   prefix - few different solved and penalty values, and the names are all the prefixes of
#            random 8-letter words, so many names are prefixes of others ("ab" < "abq" < "abqx")
#   hard   - higher solved often comes with higher penalty, and equal solved with names in
#            reverse order (breaks a sort that forgets any of the 3 keys)
import random
import string
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)

names = set()
out_names = []
while len(out_names) < n:
    if mode == "small":
        name = "".join(rng.choice("abcde") for _ in range(rng.randint(1, 3)))
    elif mode == "prefix":
        word = "".join(rng.choice("abc") for _ in range(2)) + "".join(rng.choice(string.ascii_lowercase) for _ in range(6))
        for k in range(1, 9):
            if len(out_names) < n and word[:k] not in names:
                names.add(word[:k])
                out_names.append(word[:k])
        continue
    else:
        name = "".join(rng.choice(string.ascii_lowercase) for _ in range(rng.randint(1, 8)))
    if name not in names:
        names.add(name)
        out_names.append(name)

lines = [str(n)]
for i, name in enumerate(out_names):
    if mode == "small":
        s, p = rng.randint(0, 3), rng.randint(0, 20)
    elif mode == "ties":
        s, p = 7, 345
    elif mode == "prefix":
        s, p = rng.randint(4, 5), rng.choice([10, 20])
    elif mode == "hard":
        s = rng.randint(0, 12)
        p = min(100000, s * 8000 + rng.randint(0, 3))
    else:
        s, p = rng.randint(0, 12), rng.randint(0, 100000)
    lines.append(f"{s} {p} {name}")
if mode == "hard":
    body = lines[1:]
    body.sort(key=lambda line: line.split()[2], reverse=True)
    lines = [lines[0]] + body
print("\n".join(lines))
