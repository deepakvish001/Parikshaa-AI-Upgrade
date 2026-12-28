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
total = copies = 0
for _ in range(t):
    n = ints(1, 1, 30000)[0]
    total += n
    label = ints(n, 0, 1000)
    ints(n, 0, 9999)
    row = line().split(" ")
    need(all(x.isdigit() and str(int(x)) == x for x in row), "whole numbers with one space between")
    w = int(row[0])
    copies += w
    need(len(row) == w + 1 and all(int(x) <= 9999 for x in row[1:]), "w draws from 0 to 9999")
    sizes = {}
    for c in label:
        sizes[c] = sizes.get(c, 0) + 1
    need(w == max(sizes.values()) * len(sizes) - n, "w is the number of copies needed")
need(total <= 30000 and copies <= 60000, "the sums of n and w are within their limits")

need(AT == len(DATA), "extra lines at the end")
