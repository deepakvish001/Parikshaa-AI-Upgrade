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
    n, c = ints(2, 1, 10000)
    need(c <= 8, "at most 8 columns")
    total += n * c
    words = line().split()
    need(len(words) == c and all(w in ("drop", "mean", "median", "flag") for w in words), "c words of the four")
    for _ in range(n):
        row = line().split()
        need(len(row) == c and all(x == "nan" or -10000 <= float(x) <= 10000 for x in row), "c numbers from -10000 to 10000 or nan")
need(total <= 40000, "the sum of n * c is at most 40000")

need(AT == len(DATA), "extra lines at the end")
