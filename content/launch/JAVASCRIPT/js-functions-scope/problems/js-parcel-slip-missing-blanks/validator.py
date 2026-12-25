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


r, q = ints(2, 0)
need(r <= 100 and 1 <= q <= 2000, "r or q out of range")
for _ in range(q):
    p = line().split()
    if p[0] == "board":
        need(len(p) == 2 and 0 <= int(p[1]) <= 100, "bad board line")
    else:
        need(p[0] == "book" and len(p) == 5 and 1 <= int(p[1]) <= 1000, "bad book line")
        for s, hi in zip(p[2:], (100, 100000, 100000)):
            need(s == "-" or 0 <= int(s) <= hi, "value out of range")

need(AT == len(DATA), "extra lines at the end")
