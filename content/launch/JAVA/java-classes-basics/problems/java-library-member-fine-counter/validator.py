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


p = line().split()
need(len(p) == 3 and p[0].isalpha() and p[2].isalpha() and 1 <= int(p[1]) <= 10, "bad first line")
q, = ints(1, 1, 2000)
for _ in range(q):
    t, m, x = ints(3, -100000, 10000000)
    need(t in (1, 2, 3) and m in (1, 2), "bad type or member")
    need(t != 1 or x == 0, "x must be 0 for borrow")
    need(t != 2 or 0 <= x <= 1000, "late out of range")

need(AT == len(DATA), "extra lines at the end")
