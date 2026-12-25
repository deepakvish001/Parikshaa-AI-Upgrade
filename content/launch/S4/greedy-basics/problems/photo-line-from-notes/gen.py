# Args: seed n mode ids. Builds a real line of n people, writes each person's note (height,
# how many people at least as tall stand in front), and prints the notes in the order of ids.
# Heights are in millimetres, 1..3000.
# mode (the heights along the line):
#   rand     - random heights in 1000..1800 (many equal heights when n is large)
#   distinct - all heights different, random order
#   equal    - everyone the same height (the counts are 0, 1, 2, ...)
#   few      - only 2 or 3 different heights (many ties)
#   inc      - heights rise from front to back (all counts small)
#   dec      - heights fall from front to back (the counts are the positions)
#   tallback - short people in front, tall people at the back, with ties
#   wide     - random heights in 1..3000
#   alt      - short and tall people by turns, in 2 narrow bands (the counts of the short are large and
#              those of the tall small: catches ordering by the count)
#   pairs    - every height is shared by 2 people, random order (ties inside many height groups)
# ids (who gets which person number):
#   shuf     - random numbers
#   line     - person j is the j-th in the line
#   rev      - person 1 is at the back
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "rand"
ids = args[3] if len(args) > 3 else "shuf"
rng = random.Random(seed)

if mode == "rand":
    hs = [rng.randint(1000, 1800) for _ in range(n)]
elif mode == "distinct":
    hs = rng.sample(range(1, 3001), n)
elif mode == "equal":
    hs = [rng.randint(1000, 1800)] * n
elif mode == "few":
    pool = rng.sample(range(1200, 1700), rng.randint(2, 3))
    hs = [rng.choice(pool) for _ in range(n)]
elif mode == "inc":
    hs = sorted(rng.randint(1000, 1800) for _ in range(n))
elif mode == "dec":
    hs = sorted((rng.randint(1000, 1800) for _ in range(n)), reverse=True)
elif mode == "tallback":
    hs = sorted(rng.randint(1000, 1800) for _ in range(n))
    for _ in range(n // 10):
        a, b = rng.randrange(n), rng.randrange(n)
        hs[a], hs[b] = hs[b], hs[a]
elif mode == "wide":
    hs = [rng.randint(1, 3000) for _ in range(n)]
elif mode == "alt":
    hs = [rng.randint(1000, 1005) if j % 2 else rng.randint(1700, 1705) for j in range(n)]
elif mode == "pairs":
    base = rng.sample(range(1, 3001), (n + 1) // 2)
    hs = (base + base)[:n]
    rng.shuffle(hs)
else:
    raise SystemExit("unknown mode " + mode)

ks = [sum(1 for t in range(j) if hs[t] >= hs[j]) for j in range(n)]
if ids == "shuf":
    perm = list(range(n))
    rng.shuffle(perm)          # perm[j] = person number (0-based) of line place j
elif ids == "line":
    perm = list(range(n))
elif ids == "rev":
    perm = list(range(n - 1, -1, -1))
else:
    raise SystemExit("unknown ids " + ids)
notes = [None] * n
for j in range(n):
    notes[perm[j]] = (hs[j], ks[j])
lines = [str(n)] + [f"{a} {b}" for a, b in notes]
sys.stdout.write("\n".join(lines) + "\n")
