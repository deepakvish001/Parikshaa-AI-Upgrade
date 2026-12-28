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


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    n, d, q, k = ints(4, 1, 20000)
    need(d <= 6 and q <= 40 and k <= 50, "sizes")
    total += n * d
    seen = set()
    for _ in range(n):
        row = ints(3 + d, -1000, 1000000)
        need(row[0] >= 1 and row[1] >= 1 and row[2] in (0, 1), "notice, version, gone")
        need(max(row[3:]) <= 1000, "a vector number is at most 1000")
        need((row[0], row[1]) not in seen, "a version comes once for each notice")
        seen.add((row[0], row[1]))
    for _ in range(q):
        ints(d, -1000, 1000)
need(total <= 100000, "the sum of n * d is at most 100000")

need(AT == len(DATA), "extra lines at the end")
