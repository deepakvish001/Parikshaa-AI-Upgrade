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


h, w, q = line().split()
h, w, q = int(h), int(w), int(q)
need(1 <= h <= 100000 and 1 <= w <= 100000 and 1 <= q <= 20000, "h, w or q out of range")
for _ in range(q):
    r1, c1, r2, c2 = ints(4, 1, 100000)
    need(r1 <= h and r2 <= h and c1 <= w and c2 <= w, "plot outside the farm")

need(AT == len(DATA), "extra lines at the end")
