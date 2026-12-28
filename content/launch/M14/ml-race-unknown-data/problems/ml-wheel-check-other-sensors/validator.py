import sys

DATA = sys.stdin.read().split("\n")
if DATA and DATA[-1] == "":
    DATA.pop()
AT = 0


def need(ok, message):
    if not ok:
        print(f"line {AT}: {message}", file=sys.stderr)
        sys.exit(1)


def line():
    global AT
    need(AT < len(DATA), "a line is missing")
    AT += 1
    text = DATA[AT - 1]
    need(text == text.strip() and "  " not in text, "spaces at an end, or two together")
    return text


def ints(count=None, lo=None, hi=None):
    out = []
    for x in line().split(" "):
        need(x.lstrip("-").isdigit() and str(int(x)) == x, f"{x!r} is not a plain integer")
        out.append(int(x))
    need(count is None or len(out) == count, f"expected {count} numbers, found {len(out)}")
    need(lo is None or min(out) >= lo, f"a number is below {lo}")
    need(hi is None or max(out) <= hi, f"a number is above {hi}")
    return out


t = ints(1, 1, 30)[0]
total = 0
for _ in range(t):
    seed, kind, n, q, d, g = ints(6, 0, 10 ** 9)
    need(kind <= 2 and 40 <= n <= 3000 and 20 <= q <= 4000 and 2 <= d <= 8 and 1 <= g <= 10 and q >= 20 * g, "sizes within the limits")
    total += n + q
    for _ in range(n):
        row = ints(d + 2, -10000, 10000)
        need(row[0] == 0 and row[-1] in (0, 1), "box 0 and a label of 0 or 1")
    for _ in range(q):
        row = ints(d + 1, -10000, 10000)
        need(1 <= row[0] <= g, "a box number from 1 to g")
need(total <= 8000, "the sum of n + q is at most 8000")

need(AT == len(DATA), "extra lines at the end")
