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


m, n = ints(2, 1, 10**9)
need(n <= 50000, "n too large")
tokens = line().split()
need(len(tokens) == n, "wrong count")
height = 0
for t in tokens:
    if t in ("+", "*", "^"):
        need(height >= 2, "not enough values")
        height -= 1
    else:
        need(t.isdigit() and 1 <= int(t) <= 10**9, "bad number")
        height += 1
need(height == 1, "the formula must leave one value")

need(AT == len(DATA), "extra lines at the end")
