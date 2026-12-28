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
words = 0
size = 0
for _ in range(t):
    m, r, v = ints(3, 1, 100000)
    need(r <= 1000 and v <= 1000, "at most 1000 recipes and 1000 words in the list")
    words += m
    size += r * v
    ints(m, 0, r - 1)
    ints(m, -1, v - 1)
need(words <= 100000, "the sum of m is at most 100000")
need(size <= 100000, "the tables hold at most 100000 cells")

need(AT == len(DATA), "extra lines at the end")
