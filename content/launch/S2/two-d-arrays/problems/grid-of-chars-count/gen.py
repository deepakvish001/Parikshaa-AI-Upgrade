# Args: seed n m k [mode]. Prints one test. Letters come from the first k letters a, b, c, ...
# Modes: random (default), tie (the two top letters have the same count),
#        one (every cell is the same letter), firstrow (row 0 is all the last letter, which is not the answer).
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, k = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
letters = [chr(ord("a") + i) for i in range(k)]
total = n * m
if mode == "one":
    cells = [rng.choice(letters)] * total
elif mode == "tie" and k >= 2 and total >= 2:
    pool = letters[:]
    rng.shuffle(pool)
    x, y, rest = pool[0], pool[1], pool[2:]
    if rest:
        q = (total + len(rest) + 1) // (len(rest) + 2) + 1
        q = min(q, total // 2)
    else:
        q = total // 2
    cells = [x] * q + [y] * q
    left = total - 2 * q
    if rest:
        for i in range(left):
            cells.append(rest[i % len(rest)])
    else:
        cells += [x] * left
    rng.shuffle(cells)
elif mode == "firstrow" and n >= 2:
    last = letters[-1]
    cells = [last] * m
    for _ in range((n - 1) * m):
        cells.append(letters[0] if rng.random() < 0.6 else rng.choice(letters[:-1] or letters))
else:
    cells = [rng.choice(letters) for _ in range(total)]
rows = ["".join(cells[r * m:(r + 1) * m]) for r in range(n)]
sys.stdout.write(f"{n} {m}\n" + "\n".join(rows) + "\n")
