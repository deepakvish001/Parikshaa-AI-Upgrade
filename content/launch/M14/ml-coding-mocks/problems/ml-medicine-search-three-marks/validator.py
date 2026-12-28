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
    q, m, s, k = ints(4, 1, 6000)
    need(q <= 2000 and s <= m <= 5000, "q is at most 2000, s at most m, m at most 5000")
    total += q * m
    for _ in range(q):
        ints(m, 0, 5)
    for _ in range(q):
        row = ints(s, 0, m - 1)
        need(len(set(row)) == s, "the shown medicines of a row are all different")
need(total <= 100000, "the sum of q * m is at most 100000")

need(AT == len(DATA), "extra lines at the end")
