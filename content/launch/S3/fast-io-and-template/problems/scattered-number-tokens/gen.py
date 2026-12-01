# Args: seed n mode. Prints one test: n alone on line 1, then the n numbers spread over lines.
# The layout is random: 1 to 3 spaces between numbers, spaces at the start or end of a line,
# 0 to 6 numbers on a line, and blank lines (empty or only spaces). Line 2 is never the whole list.
# Modes:
#   small  - numbers from -9 to 9 (the brute checks these)
#   random - numbers from -10^9 to 10^9
#   big    - numbers close to 10^9 (an int sum wraps after 3 numbers)
#   neg    - every number negative
#   ties   - numbers from only 4 values, so the maximum appears many times
#   one    - exactly 1 number per line, no blank lines (a line-per-number reader passes this one)
#   tight  - numbers from -9 to 9 with 1 space and about 20 per line (the largest n under 1 MiB)
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
B = 10**9
vals = [rng.randint(-B, B) for _ in range(4)]


def value():
    if mode in ("small", "tight"):
        return rng.randint(-9, 9)
    if mode == "big":
        return rng.randint(B - 1000, B)
    if mode == "neg":
        return rng.randint(-B, -1)
    if mode == "ties":
        return rng.choice(vals)
    return rng.randint(-B, B)


a = [value() for _ in range(n)]
lines = [str(n)]
if mode == "one":
    lines += [str(v) for v in a]
elif mode == "tight":
    for k in range(0, n, 20):
        lines.append(" ".join(map(str, a[k:k + 20])))
else:
    k = 0
    first = True
    while k < n:
        if rng.random() < 0.15:
            lines.append(" " * rng.randint(0, 3))
            continue
        cnt = rng.randint(1, 6)
        if first and n > 1:
            cnt = min(cnt, n - 1)
        first = False
        part = a[k:k + cnt]
        k += cnt
        line = ""
        for v in part:
            line += " " * rng.randint(1, 3) + str(v)
        line = line[rng.randint(0, 1):] if line.startswith("  ") else line.lstrip() if rng.random() < 0.5 else line
        lines.append(line + " " * rng.randint(0, 2))
print("\n".join(lines))
