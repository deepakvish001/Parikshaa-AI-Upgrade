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


OK = [(0x20, 0x7E), (0xA0, 0x24F), (0x300, 0x36F), (0x900, 0x97F), (0x2070, 0x2071), (0x2074, 0x2079), (0x2460, 0x2473), (0xFF01, 0xFF5E)]
t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    n = ints(1, 1, 5000)[0]
    total += n
    for _ in range(n):
        row = line().split(" ")
        need(1 <= len(row) <= 24, "a name has 1 to 24 code points")
        for x in row:
            need(len(x) == 4 and all(c in "0123456789ABCDEF" for c in x), "a code point is 4 capital hexadecimal digits")
            need(any(a <= int(x, 16) <= b for a, b in OK), "a code point out of the allowed blocks")
need(total <= 10000, "the sum of n is at most 10000")

need(AT == len(DATA), "extra lines at the end")
