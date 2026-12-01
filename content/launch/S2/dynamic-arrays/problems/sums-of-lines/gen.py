# Args: seed t total lo hi [mode]. Prints one test: t, then t lines holding `total` numbers in lo..hi
# (at most 10^4 on a line). Some lines are empty; the last line is never empty.
# Modes: random (default), empty (about half the lines empty), big (values near hi, so a line's sum
#        passes 2^31 - 1), neg (every value below 0), tie (the largest sum appears again on a later line),
#        one (every line has exactly one number).
import random
import sys

args = sys.stdin.readline().split()
seed, t, total, lo, hi = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)
CAP = 10000
p_empty = 0.5 if mode == "empty" else (0.0 if mode == "one" else 0.15)
filled = [i for i in range(t) if i == t - 1 or rng.random() >= p_empty]
if total < len(filled):
    filled = filled[len(filled) - total:]
counts = [0] * t
for i in filled:
    counts[i] = 1
left = total - len(filled)
if mode == "one":
    left = 0
while left > 0:
    j = rng.choice(filled)
    if counts[j] < CAP:
        counts[j] += 1
        left -= 1


def value():
    if mode == "big":
        return rng.randint(hi - hi // 10, hi)
    if mode == "neg":
        return rng.randint(lo, min(hi, -1))
    return rng.randint(lo, hi)


rows = [[value() for _ in range(c)] for c in counts]
if mode == "tie" and t >= 3:
    sums = [sum(r) for r in rows]
    m = sums.index(max(sums))
    if rows[m] and m < t - 2:
        j = rng.randint(m + 1, t - 2)
        if rows[j]:
            copy = rows[m][:]
            rng.shuffle(copy)
            rows[j] = copy
print(t)
for r in rows:
    print(" ".join(map(str, r)))
