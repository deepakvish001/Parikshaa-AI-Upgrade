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


n, t = ints(2, 1, 4000)
need(n <= 1000, "n out of range")
s = 0
for _ in range(n):
    a, b = line().split()
    a, b = int(a), int(b)
    need(a >= 1, "w must be positive")
    need(0 <= b <= 100, "c out of range")
    s += a
need(s <= 4000, "too many seats")
need(t <= s, "T above the number of seats")

need(AT == len(DATA), "extra lines at the end")
