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
    ints(1, 1, 10000)
    row = line().split(" ")
    need(1 <= len(row) <= 10000, "a name has 1 to 10000 code points")
    total += len(row)
    for x in row:
        need(len(x) == 4 and all(c in "0123456789ABCDEF" for c in x), "a code point is 4 capital hexadecimal digits")
        v = int(x, 16)
        need(0x20 <= v <= 0x7E or 0x900 <= v <= 0x97F or v == 0x200C, "a code point out of the allowed blocks")
need(total <= 50000, "all names together have at most 50000 code points")

need(AT == len(DATA), "extra lines at the end")
