# Args: seed n m mode. Prints one test: "n m", then m lines "l r".
# Size note: the statement allows n up to 10^6 and m up to 10^5, but 10^5 lines of 2 random
# 6- or 7-digit bulb numbers are about 1.4 MB, over the 900 KB test cap. So the tests with
# m = 10^5 use short lines (mode long: l is 1 digit) and the random tests with n = 10^6 use
# m up to 6 * 10^4.
# Modes:
#   random - l <= r uniform on 1..n
#   long   - l in 1..9, r in n-9..n: every switch covers almost every bulb (slow for the
#            bulb-by-bulb toggle, which walks about n bulbs per switch)
#   full   - every switch is l = 1, r = n
#   first  - every switch is l = r = 1
#   pairs  - every switch comes twice in a row, so every bulb ends off (answer 0)
#   short  - ranges of 1 to 5 bulbs
#   touch  - each range starts right after the previous one ends (r + 1 = next l)
#   nested - ranges that shrink toward the middle, one inside the next
import random
import sys

args = sys.stdin.readline().split()
seed, n, m = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)


def seg():
    a, b = rng.randint(1, n), rng.randint(1, n)
    return min(a, b), max(a, b)


out = [f"{n} {m}"]
rows = []
nxt = 1
while len(rows) < m:
    if mode == "long":
        l, r = rng.randint(1, min(9, n)), rng.randint(max(1, n - 9), n)
        l = min(l, r)
    elif mode == "full":
        l, r = 1, n
    elif mode == "first":
        l = r = 1
    elif mode == "pairs":
        l, r = seg()
        rows.append((l, r))
    elif mode == "short":
        l = rng.randint(1, n)
        r = min(n, l + rng.randint(0, 4))
    elif mode == "touch":
        if nxt > n:
            nxt = 1
        l = nxt
        r = rng.randint(l, min(n, l + 9))
        nxt = r + 1
    elif mode == "nested":
        k = len(rows) % ((n + 1) // 2)
        l, r = 1 + k, n - k
    else:
        l, r = seg()
    rows.append((l, r))
rows = rows[:m]
out += [f"{l} {r}" for l, r in rows]
sys.stdout.write("\n".join(out) + "\n")
