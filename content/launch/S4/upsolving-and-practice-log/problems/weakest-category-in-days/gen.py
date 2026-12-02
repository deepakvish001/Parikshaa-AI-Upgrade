# Args: seed n q cmode qmode. Prints one test: "n q", the n categories (1..6), then q lines "l r".
# Size note: n = 2 * 10^5 entries take 400 KB, so the tests with n near 2 * 10^5 stop at about
# 3.2 * 10^4 questions, and the test with q = 5 * 10^4 uses a smaller n. That keeps every input
# under 900 KB.
# cmode (the categories):
#   rand   - uniform in 1..6
#   skew   - category 4 (algorithm) twice as likely as each other one
#   pair   - only 2 categories, x and y with x > y in the list order, in random order: many ties
#   one    - every entry has 1 random category
#   blocks - runs of 1 category, each 1 to 50 long
#   cycle  - 6 5 4 3 2 1 6 5 4 ...: every window of a multiple of 6 is a 6-way tie
#   late   - categories 5 and 6 only, so the answer is never misread
# qmode (the questions):
#   rand   - l <= r uniform
#   wide   - l in the first tenth, r in the last tenth (the most work for a direct count)
#   single - l = r
#   short  - r - l < 6
#   tail   - l in the second half (catches counting from entry 1)
#   full   - every question is 1 n
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = int(args[0]), int(args[1]), int(args[2])
cmode = args[3] if len(args) > 3 else "rand"
qmode = args[4] if len(args) > 4 else "rand"
rng = random.Random(seed)

if cmode == "rand":
    a = [rng.randint(1, 6) for _ in range(n)]
elif cmode == "skew":
    a = [rng.choice((1, 2, 3, 4, 4, 5, 6)) for _ in range(n)]
elif cmode == "pair":
    y = rng.randint(1, 5)
    x = rng.randint(y + 1, 6)
    a = [rng.choice((x, y)) for _ in range(n)]
elif cmode == "one":
    v = rng.randint(1, 6)
    a = [v] * n
elif cmode == "blocks":
    a = []
    while len(a) < n:
        a.extend([rng.randint(1, 6)] * rng.randint(1, 50))
    a = a[:n]
elif cmode == "cycle":
    a = [6 - (i % 6) for i in range(n)]
elif cmode == "late":
    a = [rng.randint(5, 6) for _ in range(n)]
else:
    raise SystemExit("unknown cmode " + cmode)


def query():
    if qmode == "wide":
        span = max(1, n // 10)
        return rng.randint(1, span), rng.randint(n - span + 1, n)
    if qmode == "single":
        x = rng.randint(1, n)
        return x, x
    if qmode == "short":
        l = rng.randint(1, n)
        return l, min(n, l + rng.randint(0, 5))
    if qmode == "tail":
        a1, b1 = rng.randint((n + 1) // 2, n), rng.randint((n + 1) // 2, n)
        return min(a1, b1), max(a1, b1)
    if qmode == "full":
        return 1, n
    a1, b1 = rng.randint(1, n), rng.randint(1, n)
    return min(a1, b1), max(a1, b1)


lines = [f"{n} {q}", " ".join(map(str, a))]
for _ in range(q):
    l, r = query()
    lines.append(f"{l} {r}")
sys.stdout.write("\n".join(lines) + "\n")
