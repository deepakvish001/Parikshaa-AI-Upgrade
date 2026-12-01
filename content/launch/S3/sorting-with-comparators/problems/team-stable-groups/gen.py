# Args: seed n mode. Prints one test. Every player name is different.
# Modes:
#   small    - 3 teams, ratings from 3 values, short names (many ties; the brute checks these)
#   random   - about n / 10 teams, ratings anywhere in 0..3000
#   ties     - 4 teams, ratings from only 3 values: long runs of equal (team, rating) players
#   reverse  - teams first appear in reverse alphabetical order (breaks alphabetical team order)
#   oneteam  - every player in the same team
#   allteams - every player in a team of their own
#   same     - 1 team and 1 rating for everybody: the output is the input order
import random
import string
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)


def word(lo, hi, letters=string.ascii_lowercase):
    return "".join(rng.choice(letters) for _ in range(rng.randint(lo, hi)))


names, seen = [], set()
while len(names) < n:
    w = word(1, 3, "abcdefghij") if mode == "small" and n <= 300 else word(4, 8)
    if w not in seen:
        seen.add(w)
        names.append(w)

if mode == "small":
    teams = ["red", "blue", "green"]
elif mode == "ties":
    teams = [word(3, 8) for _ in range(4)]
elif mode == "reverse":
    teams = sorted({word(2, 8) for _ in range(max(2, n // 20))}, reverse=True)
elif mode in ("oneteam", "same"):
    teams = [word(1, 8)]
elif mode == "allteams":
    pool, s = [], set()
    while len(pool) < n:
        w = word(1, 8)
        if w not in s:
            s.add(w)
            pool.append(w)
    teams = pool
else:
    teams = [word(1, 8) for _ in range(max(1, n // 10))]

rows = []
for i in range(n):
    if mode == "allteams":
        t = teams[i]
    elif mode == "reverse":
        # the first len(teams) players introduce the teams in reverse alphabetical order
        t = teams[i] if i < len(teams) else rng.choice(teams)
    else:
        t = rng.choice(teams)
    if mode in ("small", "ties"):
        r = rng.choice([1500, 1600, 1700])
    elif mode == "same":
        r = 2000
    elif mode == "reverse":
        r = rng.choice([0, 1200, 2400, 3000])
    else:
        r = rng.randint(0, 3000)
    rows.append(f"{names[i]} {t} {r}")
print(str(n) + "\n" + "\n".join(rows))
