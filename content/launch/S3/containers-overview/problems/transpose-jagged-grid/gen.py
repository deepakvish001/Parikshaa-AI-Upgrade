# Args: seed r maxlen mode. Prints one test. Row lengths are in 1..maxlen; keep r * maxlen
# small enough that the total number of cells stays at most 10^5 (the generator stops adding
# cells at 10^5 and shortens the last rows to 1 if needed).
# Modes:
#   small      - values 1..50 (the brute checks these)
#   tiny       - values 1..9: short lines, so the input stays under 1 MiB at 10^5 cells
#   big        - values anywhere in 1..10^6
#   spike      - every row has length 1 except 1 row in the middle with length maxlen (values 1..9):
#                few cells but many columns times many rows (breaks "scan every row for every column")
#   firstlong  - row 1 has length maxlen and every other row is shorter (values 1..50)
#   firstshort - row 1 has length 1 and the other rows are longer (values 1..50)
#   full       - every row has length maxlen (values 1..9): a full rectangle
import random
import sys

LIMIT = 10 ** 5
args = sys.stdin.readline().split()
seed, r, maxlen = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "small"
rng = random.Random(seed)


def value():
    if mode in ("tiny", "spike", "full"):
        return rng.randint(1, 9)
    if mode == "big":
        return rng.randint(1, 10 ** 6)
    return rng.randint(1, 50)


lengths = []
for i in range(r):
    if mode == "spike":
        lengths.append(maxlen if i == r // 2 else 1)
    elif mode == "firstlong":
        lengths.append(maxlen if i == 0 else rng.randint(1, max(1, maxlen - 1)))
    elif mode == "full":
        lengths.append(maxlen)
    elif mode == "firstshort":
        lengths.append(1 if i == 0 else rng.randint(min(2, maxlen), maxlen))
    else:
        lengths.append(rng.randint(1, maxlen))
total = 0
for i in range(r):
    left = LIMIT - total - (r - 1 - i)
    lengths[i] = max(1, min(lengths[i], left))
    total += lengths[i]
lines = [str(r)]
for length in lengths:
    lines.append(" ".join([str(length)] + [str(value()) for _ in range(length)]))
print("\n".join(lines))
