# Args: seed r c density [mode]. Prints one hall: r rows of c characters, each seat 'S' with chance density %.
# Modes: random (default), columns (students only in every other column, so many front-back neighbours but
#        no side-by-side pairs except in a few rows), tie (the best row is copied to a later row),
#        full (every seat taken), empty (nobody), single (c = 1 rows have no pairs).
import random
import sys

args = sys.stdin.readline().split()
seed, r, c, density = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)


def pairs(row):
    return sum(1 for j in range(len(row) - 1) if row[j] == "S" and row[j + 1] == "S")


if mode == "full":
    hall = ["S" * c for _ in range(r)]
elif mode == "empty":
    hall = ["." * c for _ in range(r)]
elif mode == "columns":
    hall = ["".join("S" if j % 2 == 0 and rng.randint(1, 100) <= density else "." for j in range(c)) for _ in range(r)]
    for _ in range(max(1, r // 10)):
        i = rng.randrange(r)
        row = list(hall[i])
        j = rng.randrange(max(1, c - 1))
        row[j] = "S"
        if j + 1 < c:
            row[j + 1] = "S"
        hall[i] = "".join(row)
else:
    hall = ["".join("S" if rng.randint(1, 100) <= density else "." for _ in range(c)) for _ in range(r)]
    if mode == "tie" and r >= 2:
        counts = [pairs(row) for row in hall]
        b = counts.index(max(counts))
        later = rng.randrange(b + 1, r) if b + 1 < r else None
        if later is None:
            hall[0] = hall[b]
        else:
            hall[later] = hall[b]
print(r, c)
print("\n".join(hall))
