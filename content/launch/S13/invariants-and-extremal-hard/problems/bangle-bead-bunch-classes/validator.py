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


m, c = ints(2, 1)
need(m <= 50000 and c <= 2000, "m or c is too large")
ints(c, 1, 10**6)
total = 0
for _ in range(m):
    w = [int(x) for x in line().split()]
    need(len(w) >= 3 and len(w) == 1 + 2 * w[0], "a bangle needs r and then r pairs")
    total += w[0]
    need(all(1 <= x <= c for x in w[1::2]), "a colour is out of range")
    need(all(1 <= x <= 10**6 for x in w[2::2]), "a count is out of range")
need(total <= 50000, "the sum of r must be at most 50000")

need(AT == len(DATA), "extra lines at the end")
