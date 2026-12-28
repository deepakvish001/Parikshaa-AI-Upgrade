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
for _ in range(t):
    c, h, w, q = ints(4, 1, 2048)
    need(c <= 1024 and q <= 40, "at most 1024 channels and 40 layers")
    for _ in range(q):
        row = line().split()
        need(row and row[0] in ("conv", "pool", "flatten", "dense"), "a known layer")
        need(all(x.isdigit() for x in row[1:]), "whole numbers")
        v = [int(x) for x in row[1:]]
        need(len(v) == {"conv": 5, "pool": 2, "flatten": 0, "dense": 2}[row[0]], "the right count of numbers")
        if row[0] == "conv":
            need(1 <= min(v[:4]) and max(v[:2]) <= 1024 and max(v[2:4]) <= 11 and v[4] <= 5, "conv numbers")
        elif row[0] == "pool":
            need(1 <= min(v) and max(v) <= 11, "pool numbers")
        elif row[0] == "dense":
            need(1 <= min(v) and max(v) <= 10 ** 10, "dense numbers")

need(AT == len(DATA), "extra lines at the end")
